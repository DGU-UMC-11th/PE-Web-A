package com.umc.movie.service;

import com.umc.movie.dto.CreateRatingRequest;
import com.umc.movie.dto.UpdateRatingRequest;
import com.umc.movie.entity.Member;
import com.umc.movie.entity.Rating;
import com.umc.movie.exception.ApiException;
import com.umc.movie.repository.MemberRepository;
import com.umc.movie.repository.RatingRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class RatingServiceTest {

    @Mock
    private RatingRepository ratingRepository;

    @Mock
    private MemberRepository memberRepository;

    @InjectMocks
    private RatingService ratingService;

    private static final Long MOVIE_ID = 550L;

    // memberId는 DB가 채우는 값이라 setter/빌더가 없으므로 테스트에서만 리플렉션으로 넣어줍니다
    private Member createMember(Long memberId, String nickname) {
        Member member = Member.builder()
                .email(nickname + "@umc.com")
                .password("encoded-password")
                .nickname(nickname)
                .build();
        ReflectionTestUtils.setField(member, "memberId", memberId);
        return member;
    }

    @Test
    @DisplayName("같은 회원이 같은 영화에 평점을 중복 등록하면 RATING409_1 ApiException을 던지고 저장은 호출되지 않는다")
    void create_duplicate() {
        // given
        Long memberId = 1L;
        CreateRatingRequest request = new CreateRatingRequest(MOVIE_ID, 5, "인생 영화입니다.");
        given(memberRepository.findById(memberId)).willReturn(Optional.of(createMember(memberId, "owner")));
        given(ratingRepository.existsByMember_MemberIdAndMovieId(memberId, MOVIE_ID)).willReturn(true);

        // when & then
        assertThatThrownBy(() -> ratingService.create(memberId, request))
                .isInstanceOf(ApiException.class)
                .satisfies(e -> {
                    ApiException exception = (ApiException) e;
                    assertThat(exception.getCode()).isEqualTo("RATING409_1");
                    assertThat(exception.getStatus()).isEqualTo(HttpStatus.CONFLICT);
                });

        verify(ratingRepository, never()).save(any(Rating.class));
    }

    @Test
    @DisplayName("다른 회원의 평점을 수정하려 하면 RATING403_1 ApiException을 던지고 저장/변경이 일어나지 않는다")
    void update_notOwner() {
        // given
        Long ownerId = 1L;
        Long otherMemberId = 2L;
        Long ratingId = 10L;
        Rating rating = Rating.builder()
                .member(createMember(ownerId, "owner"))
                .movieId(MOVIE_ID)
                .score(5)
                .comment("인생 영화입니다.")
                .build();
        given(ratingRepository.findById(ratingId)).willReturn(Optional.of(rating));

        UpdateRatingRequest request = new UpdateRatingRequest(1, "남의 평점을 바꿔보자");

        // when & then
        assertThatThrownBy(() -> ratingService.update(otherMemberId, ratingId, request))
                .isInstanceOf(ApiException.class)
                .satisfies(e -> {
                    ApiException exception = (ApiException) e;
                    assertThat(exception.getCode()).isEqualTo("RATING403_1");
                    assertThat(exception.getStatus()).isEqualTo(HttpStatus.FORBIDDEN);
                });

        // 저장 호출이 없고, 엔티티 값도 그대로여야 합니다 (변경 감지로 UPDATE될 여지도 없음)
        verify(ratingRepository, never()).saveAndFlush(any(Rating.class));
        verify(ratingRepository, never()).save(any(Rating.class));
        assertThat(rating.getScore()).isEqualTo(5);
        assertThat(rating.getComment()).isEqualTo("인생 영화입니다.");
    }
}
