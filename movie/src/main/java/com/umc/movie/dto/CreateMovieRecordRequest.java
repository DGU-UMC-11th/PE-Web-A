// src/main/java/com/umc/movie/dto/CreateMovieRecordRequest.java
package com.umc.movie.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

@Schema(description = "영화 기록 저장 요청 (평점 + 선택적 즐겨찾기)")
public record CreateMovieRecordRequest(
        @Schema(description = "기록할 영화의 TMDB 영화 ID (양수)", example = "550")
        @NotNull(message = "영화 ID를 입력해주세요.")
        @Positive(message = "영화 ID는 양수여야 합니다.")
        Long movieId,

        @Schema(description = "평점 (1~5)", example = "5", minimum = "1", maximum = "5")
        @NotNull(message = "평점을 입력해주세요.")
        @Min(value = 1, message = "평점은 1점 이상이어야 합니다.")
        @Max(value = 5, message = "평점은 5점 이하여야 합니다.")
        Integer score,

        @Schema(description = "코멘트 (선택, 500자 이하)", example = "인생 영화입니다.", nullable = true)
        @Size(max = 500, message = "코멘트는 500자 이하로 입력해주세요.")
        String comment,

        @Schema(description = "즐겨찾기에도 함께 추가할지 여부", example = "true")
        @NotNull(message = "즐겨찾기 추가 여부를 입력해주세요.")
        Boolean addToFavorites
) {}
