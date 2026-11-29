package com.umc.movie.controller;

import com.umc.movie.entity.Favorite;
import com.umc.movie.entity.Member;
import com.umc.movie.repository.FavoriteRepository;
import com.umc.movie.repository.MemberRepository;
import com.umc.movie.repository.RatingRepository;
import com.umc.movie.util.JwtUtil;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoSpyBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.doReturn;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 영화 기록(평점 + 즐겨찾기) 저장의 트랜잭션 롤백을 검증합니다.
 *
 * 이 클래스에는 일부러 @Transactional을 붙이지 않습니다.
 * 테스트 전체가 하나의 트랜잭션으로 묶이면 서비스의 트랜잭션이 그 안에 합류해버려서
 * "서비스가 스스로 롤백했는지"를 확인할 수 없기 때문입니다.
 * 대신 @BeforeEach/@AfterEach에서 데이터를 직접 넣고 지워 테스트 간 오염을 막습니다.
 */
@SpringBootTest
@AutoConfigureMockMvc
class MovieRecordApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private RatingRepository ratingRepository;

    // 실제 저장소처럼 동작하되, 필요한 테스트에서만 사전 중복 검사 결과를 바꿔치기하기 위해 spy로 둡니다
    @MockitoSpyBean
    private FavoriteRepository favoriteRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private static final long MOVIE_ID = 550L;
    private static final String MOVIE_RECORD_BODY =
            "{\"movieId\": " + MOVIE_ID + ", \"score\": 5, \"comment\": \"인생 영화입니다.\", \"addToFavorites\": true}";

    private Member member;
    private String bearerToken;

    @BeforeEach
    void setUp() {
        member = memberRepository.save(Member.builder()
                .email("record@umc.com")
                .password("encoded-password")
                .nickname("기록러")
                .build());
        bearerToken = "Bearer " + jwtUtil.createAccessToken(member.getMemberId(), member.getEmail());

        // 이 회원은 이미 해당 영화를 즐겨찾기해 둔 상태입니다
        favoriteRepository.save(Favorite.builder()
                .member(member)
                .movieId(MOVIE_ID)
                .build());
    }

    @AfterEach
    void tearDown() {
        // 테스트 트랜잭션이 없어 실제로 커밋된 데이터이므로 직접 지웁니다 (FK 때문에 자식부터)
        Long memberId = member.getMemberId();
        favoriteRepository.deleteAll(favoriteRepository.findByMember_MemberIdOrderByFavoriteIdDesc(memberId));
        ratingRepository.deleteAll(ratingRepository.findByMember_MemberIdOrderByRatingIdDesc(memberId));
        memberRepository.deleteById(memberId);
    }

    private int ratingCount() {
        return ratingRepository.findByMember_MemberIdOrderByRatingIdDesc(member.getMemberId()).size();
    }

    @Test
    @DisplayName("이미 즐겨찾기한 영화를 즐겨찾기 포함으로 기록하면 409 FAVORITE409_1을 응답하고 평점이 남지 않는다")
    void create_alreadyFavorite() throws Exception {
        // given
        int before = ratingCount();

        // when & then
        mockMvc.perform(post("/movie-records")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(MOVIE_RECORD_BODY))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.isSuccess").value(false))
                .andExpect(jsonPath("$.code").value("FAVORITE409_1"));

        assertThat(ratingCount()).isEqualTo(before);
    }

    /*
     * 위 테스트는 서비스가 저장 "전에" 즐겨찾기 중복을 검사해 막기 때문에
     * @Transactional이 없어도 평점이 저장될 일이 없어 통과합니다. (롤백 증명은 되지 않음)
     *
     * 롤백을 증명하려면 평점이 저장된 "뒤에" 실패해야 합니다.
     * 그래서 동시 요청 상황을 재현합니다: 사전 검사는 통과(false)했지만
     * 실제 INSERT 시점에 DB의 UNIQUE(member_id, movie_id) 제약에 걸리는 경우입니다.
     * → MovieRecordService의 @Transactional을 제거하면 평점이 커밋된 채 남아 이 테스트가 실패합니다.
     */
    @Test
    @DisplayName("평점 저장 후 즐겨찾기 저장이 DB 제약에 걸리면 409 COMMON4091을 응답하고 저장했던 평점도 롤백된다")
    void create_rollbackWhenFavoriteInsertFails() throws Exception {
        // given: 동시 요청으로 사전 중복 검사를 통과한 상황
        doReturn(false).when(favoriteRepository).existsByMember_MemberIdAndMovieId(anyLong(), anyLong());
        int before = ratingCount();

        // when & then
        mockMvc.perform(post("/movie-records")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(MOVIE_RECORD_BODY))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.isSuccess").value(false))
                .andExpect(jsonPath("$.code").value("COMMON4091"));

        assertThat(ratingCount()).isEqualTo(before);
    }
}
