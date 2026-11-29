package com.umc.movie.controller;

import com.umc.movie.dto.ApiResponse;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import static org.assertj.core.api.Assertions.assertThat;

class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler = new GlobalExceptionHandler();

    @Test
    @DisplayName("DB 무결성 제약 위반 예외는 500이 아니라 409 COMMON4091 실패 응답으로 변환한다")
    void handleDataIntegrity() {
        // given: 동시 요청으로 UNIQUE(member_id, movie_id) 제약이 DB에서 터진 상황
        DataIntegrityViolationException exception =
                new DataIntegrityViolationException("Duplicate entry '1-550' for key 'favorite.UK_member_movie'");

        // when
        ResponseEntity<ApiResponse<Void>> response = handler.handleDataIntegrity(exception);

        // then
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.CONFLICT);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().isSuccess()).isFalse();
        assertThat(response.getBody().code()).isEqualTo("COMMON4091");
        assertThat(response.getBody().message()).isEqualTo("이미 존재하는 데이터입니다.");
        assertThat(response.getBody().result()).isNull();
    }
}
