package com.umc.movie;

import com.umc.movie.dto.CreateFavoriteRequest;
import com.umc.movie.dto.CreateRatingRequest;
import com.umc.movie.dto.UpdateRatingRequest;
import com.umc.movie.entity.Favorite;
import com.umc.movie.entity.Member;
import com.umc.movie.entity.Rating;
import com.umc.movie.exception.ApiException;
import com.umc.movie.repository.FavoriteRepository;
import com.umc.movie.repository.MemberRepository;
import com.umc.movie.repository.RatingRepository;
import com.umc.movie.service.FavoriteService;
import com.umc.movie.service.RatingService;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatExceptionOfType;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ServiceUnitTests {
    @Mock MemberRepository members;
    @Mock FavoriteRepository favorites;
    @Mock RatingRepository ratings;
    @InjectMocks FavoriteService favoriteService;
    @InjectMocks RatingService ratingService;

    private final Member member = new Member("test@example.com", "unused", "테스트");

    @Test
    void duplicateRatingReturnsRating409AndDoesNotSave() {
        when(members.findById(1L)).thenReturn(Optional.of(member));
        when(ratings.existsByMember_MemberIdAndMovieId(1L, 550L)).thenReturn(true);

        assertThatExceptionOfType(ApiException.class)
                .isThrownBy(() -> ratingService.create(1L, new CreateRatingRequest(550L, 5, null)))
                .satisfies(error -> {
                    assertThat(error.getStatus()).isEqualTo(HttpStatus.CONFLICT);
                    assertThat(error.getCode()).isEqualTo("RATING409_1");
                });
        verify(ratings, never()).saveAndFlush(any());
    }

    @Test
    void editingAnotherMembersRatingReturnsRating403AndKeepsScore() {
        Member owner = mock(Member.class);
        when(owner.getMemberId()).thenReturn(2L);
        Rating rating = Rating.builder().member(owner).movieId(550L).score(5).build();
        when(ratings.findById(10L)).thenReturn(Optional.of(rating));

        assertThatExceptionOfType(ApiException.class)
                .isThrownBy(() -> ratingService.update(1L, 10L, new UpdateRatingRequest(2, null)))
                .satisfies(error -> {
                    assertThat(error.getStatus()).isEqualTo(HttpStatus.FORBIDDEN);
                    assertThat(error.getCode()).isEqualTo("RATING403_1");
                });
        assertThat(rating.getScore()).isEqualTo(5);
        verify(ratings, never()).flush();
    }

    @Test
    void newFavoriteIsSaved() {
        when(members.findById(1L)).thenReturn(Optional.of(member));
        when(favorites.saveAndFlush(any(Favorite.class))).thenAnswer(call -> call.getArgument(0));

        assertThat(favoriteService.create(1L, new CreateFavoriteRequest(550L)).movieId()).isEqualTo(550L);
        verify(favorites).saveAndFlush(any(Favorite.class));
    }

    @Test
    void duplicateFavoriteReturnsFavorite409AndDoesNotSave() {
        when(members.findById(1L)).thenReturn(Optional.of(member));
        when(favorites.existsByMember_MemberIdAndMovieId(1L, 550L)).thenReturn(true);

        assertThatExceptionOfType(ApiException.class)
                .isThrownBy(() -> favoriteService.create(1L, new CreateFavoriteRequest(550L)))
                .satisfies(error -> {
                    assertThat(error.getStatus()).isEqualTo(HttpStatus.CONFLICT);
                    assertThat(error.getCode()).isEqualTo("FAVORITE409_1");
                });
        verify(favorites, never()).saveAndFlush(any());
    }
}
