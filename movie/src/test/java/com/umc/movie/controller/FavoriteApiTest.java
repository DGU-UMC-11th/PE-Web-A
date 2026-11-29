package com.umc.movie.controller;

import com.umc.movie.entity.Favorite;
import com.umc.movie.entity.Member;
import com.umc.movie.repository.FavoriteRepository;
import com.umc.movie.repository.MemberRepository;
import com.umc.movie.util.JwtUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional // 각 테스트가 끝나면 롤백되어 테스트끼리 데이터가 섞이지 않습니다
class FavoriteApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private FavoriteRepository favoriteRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private static final long MOVIE_ID = 550L;

    private Member member;
    private String bearerToken;

    @BeforeEach
    void setUp() {
        member = memberRepository.save(Member.builder()
                .email("popcorn@umc.com")
                .password("encoded-password") // 로그인 API를 거치지 않으므로 해시 여부는 상관없습니다
                .nickname("팝콘")
                .build());

        // 로그인 API 대신 JwtUtil로 토큰을 직접 발급합니다
        bearerToken = "Bearer " + jwtUtil.createAccessToken(member.getMemberId(), member.getEmail());
    }

    private String favoriteBody(long movieId) {
        return "{\"movieId\": " + movieId + "}";
    }

    @Test
    @DisplayName("토큰 없이 즐겨찾기를 등록하면 401 AUTH401_2를 응답한다")
    void create_withoutToken() throws Exception {
        mockMvc.perform(post("/favorites")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(favoriteBody(MOVIE_ID)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.isSuccess").value(false))
                .andExpect(jsonPath("$.code").value("AUTH401_2"));
    }

    @Test
    @DisplayName("토큰을 포함해 즐겨찾기를 등록하면 201과 등록한 영화 ID를 응답한다")
    void create_withToken() throws Exception {
        mockMvc.perform(post("/favorites")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(favoriteBody(MOVIE_ID)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.isSuccess").value(true))
                .andExpect(jsonPath("$.code").value("COMMON201"))
                .andExpect(jsonPath("$.result.movieId").value(MOVIE_ID));
    }

    @Test
    @DisplayName("이미 즐겨찾기한 영화를 다시 등록하면 409 FAVORITE409_1을 응답한다")
    void create_duplicate() throws Exception {
        favoriteRepository.save(Favorite.builder()
                .member(member)
                .movieId(MOVIE_ID)
                .build());

        mockMvc.perform(post("/favorites")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(favoriteBody(MOVIE_ID)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.isSuccess").value(false))
                .andExpect(jsonPath("$.code").value("FAVORITE409_1"));
    }

    @Test
    @DisplayName("즐겨찾기하지 않은 영화의 여부를 조회하면 200과 isFavorite=false를 응답한다")
    void getStatus_notFavorite() throws Exception {
        mockMvc.perform(get("/favorites/{movieId}", MOVIE_ID)
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.isSuccess").value(true))
                .andExpect(jsonPath("$.result.isFavorite").value(false));
    }

    @Test
    @DisplayName("API 문서(/v3/api-docs)는 토큰 없이도 200으로 열린다")
    void apiDocs_withoutToken() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk());
    }
}
