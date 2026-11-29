package com.umc.movie.service;

import com.umc.movie.dto.CreateFavoriteRequest;
import com.umc.movie.dto.FavoriteResponse;
import com.umc.movie.entity.Favorite;
import com.umc.movie.entity.Member;
import com.umc.movie.exception.ApiException;
import com.umc.movie.repository.FavoriteRepository;
import com.umc.movie.repository.MemberRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class FavoriteServiceTest {

    @Mock
    private FavoriteRepository favoriteRepository;

    @Mock
    private MemberRepository memberRepository;

    @InjectMocks
    private FavoriteService favoriteService;

    private static final Long MEMBER_ID = 1L;
    private static final Long MOVIE_ID = 550L;

    private Member createMember() {
        return Member.builder()
                .email("popcorn@umc.com")
                .password("encoded-password")
                .nickname("팝콘")
                .build();
    }

    @Test
    @DisplayName("아직 즐겨찾기하지 않은 영화면 저장한다")
    void create_success() {
        // given
        CreateFavoriteRequest request = new CreateFavoriteRequest(MOVIE_ID);
        given(memberRepository.findById(MEMBER_ID)).willReturn(Optional.of(createMember()));
        given(favoriteRepository.existsByMember_MemberIdAndMovieId(MEMBER_ID, MOVIE_ID)).willReturn(false);
        // 저장소가 넘겨받은 엔티티를 그대로 돌려준다고 가정합니다
        given(favoriteRepository.save(any(Favorite.class)))
                .willAnswer(invocation -> invocation.getArgument(0));

        // when
        FavoriteResponse response = favoriteService.create(MEMBER_ID, request);

        // then
        assertThat(response.movieId()).isEqualTo(MOVIE_ID);
        verify(favoriteRepository).save(any(Favorite.class));
    }

    @Test
    @DisplayName("이미 즐겨찾기한 영화면 FAVORITE409_1 ApiException을 던지고 save는 호출되지 않는다")
    void create_duplicate() {
        // given
        CreateFavoriteRequest request = new CreateFavoriteRequest(MOVIE_ID);
        given(memberRepository.findById(MEMBER_ID)).willReturn(Optional.of(createMember()));
        given(favoriteRepository.existsByMember_MemberIdAndMovieId(MEMBER_ID, MOVIE_ID)).willReturn(true);

        // when & then
        assertThatThrownBy(() -> favoriteService.create(MEMBER_ID, request))
                .isInstanceOf(ApiException.class)
                .satisfies(e -> {
                    ApiException exception = (ApiException) e;
                    assertThat(exception.getCode()).isEqualTo("FAVORITE409_1");
                    assertThat(exception.getStatus()).isEqualTo(HttpStatus.CONFLICT);
                });

        verify(favoriteRepository, never()).save(any(Favorite.class));
    }
}
