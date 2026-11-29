// src/main/java/com/umc/movie/controller/FavoriteController.java
package com.umc.movie.controller;

import com.umc.movie.config.SwaggerConfig;
import com.umc.movie.dto.ApiResponse;
import com.umc.movie.dto.CreateFavoriteRequest;
import com.umc.movie.dto.FavoriteResponse;
import com.umc.movie.dto.FavoriteStatusResponse;
import com.umc.movie.interceptor.AuthInterceptor;
import com.umc.movie.service.FavoriteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

// 모든 API가 로그인 필요 → memberId는 요청이 아니라 AuthInterceptor가 토큰에서 꺼내 담아둔 값을 씁니다
@Tag(name = "Favorite", description = "영화 즐겨찾기 API (로그인 필요)")
@RestController
@RequiredArgsConstructor
public class FavoriteController {

    private final FavoriteService favoriteService;

    @Operation(
            summary = "즐겨찾기 등록",
            description = "로그인한 회원이 영화(TMDB 영화 ID)를 즐겨찾기에 등록합니다. "
                    + "회원 정보는 요청 바디가 아니라 `Authorization: Bearer {토큰}` 헤더의 토큰에서 꺼냅니다. "
                    + "같은 영화는 한 번만 등록할 수 있습니다."
    )
    @SecurityRequirement(name = SwaggerConfig.BEARER_AUTH)
    @ApiResponses({
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "201", description = "즐겨찾기 등록 성공",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "COMMON201",
                            value = """
                                    {"isSuccess": true, "code": "COMMON201", "message": "즐겨찾기를 등록했습니다.",
                                     "result": {"favoriteId": 1, "movieId": 550, "createdAt": "2026-11-29T12:00:00"}}"""))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "400", description = "COMMON4001 - 요청 값 검증 실패 (movieId 누락 또는 양수가 아님)",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "COMMON4001",
                            value = """
                                    {"isSuccess": false, "code": "COMMON4001", "message": "영화 ID는 양수여야 합니다.", "result": null}"""))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "401", description = "AUTH401_2 - 토큰 없음 / AUTH401_3 - 유효하지 않은 토큰 / AUTH401_4 - 만료된 토큰",
                    content = @Content(mediaType = "application/json", examples = {
                            @ExampleObject(name = "AUTH401_2 (토큰 없음)", value = """
                                    {"isSuccess": false, "code": "AUTH401_2", "message": "로그인이 필요한 요청입니다.", "result": null}"""),
                            @ExampleObject(name = "AUTH401_3 (유효하지 않은 토큰)", value = """
                                    {"isSuccess": false, "code": "AUTH401_3", "message": "유효하지 않은 토큰입니다.", "result": null}"""),
                            @ExampleObject(name = "AUTH401_4 (만료된 토큰)", value = """
                                    {"isSuccess": false, "code": "AUTH401_4", "message": "토큰이 만료되었습니다. 다시 로그인해주세요.", "result": null}""")
                    })),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "404", description = "MEMBER404_1 - 토큰의 회원이 존재하지 않음 (탈퇴 등)",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "MEMBER404_1",
                            value = """
                                    {"isSuccess": false, "code": "MEMBER404_1", "message": "해당 회원을 찾을 수 없습니다.", "result": null}"""))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "409", description = "FAVORITE409_1 - 이미 즐겨찾기한 영화 / "
                            + "COMMON4091 - 동시 요청으로 사전 검사를 통과했지만 DB UNIQUE(member_id, movie_id) 제약에 걸린 경우 "
                            + "(DataIntegrityViolationException을 GlobalExceptionHandler가 500 대신 409로 변환)",
                    content = @Content(mediaType = "application/json", examples = {
                            @ExampleObject(name = "FAVORITE409_1 (이미 즐겨찾기)", value = """
                                    {"isSuccess": false, "code": "FAVORITE409_1", "message": "이미 이 영화를 즐겨찾기하셨습니다.", "result": null}"""),
                            @ExampleObject(name = "COMMON4091 (DB 제약 위반)", value = """
                                    {"isSuccess": false, "code": "COMMON4091", "message": "이미 존재하는 데이터입니다.", "result": null}""")
                    }))
    })
    @PostMapping("/favorites")
    public ResponseEntity<ApiResponse<FavoriteResponse>> create(
            // 클라이언트가 보내는 값이 아니라 인터셉터가 채우는 값이므로 문서에서 숨깁니다
            @Parameter(hidden = true) @RequestAttribute(AuthInterceptor.MEMBER_ID) Long memberId,
            @RequestBody @Valid CreateFavoriteRequest request
    ) {
        FavoriteResponse response = favoriteService.create(memberId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created("즐겨찾기를 등록했습니다.", response));
    }

    @Operation(summary = "내 즐겨찾기 목록 조회", description = "로그인한 회원의 즐겨찾기 목록을 최신순으로 조회합니다. 토큰 필요.")
    @SecurityRequirement(name = SwaggerConfig.BEARER_AUTH)
    @ApiResponses({
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "COMMON200 - 조회 성공"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "AUTH401_2 - 토큰 없음 / AUTH401_3 - 유효하지 않은 토큰 / AUTH401_4 - 만료된 토큰")
    })
    @GetMapping("/favorites")
    public ResponseEntity<ApiResponse<List<FavoriteResponse>>> getMyFavorites(
            @RequestAttribute(AuthInterceptor.MEMBER_ID) Long memberId
    ) {
        List<FavoriteResponse> response = favoriteService.getMyFavorites(memberId);
        return ResponseEntity.ok(ApiResponse.ok("내 즐겨찾기 목록을 조회했습니다.", response));
    }

    @Operation(summary = "즐겨찾기 여부 조회", description = "해당 영화를 즐겨찾기했는지 isFavorite로 알려줍니다. 토큰 필요. 즐겨찾기하지 않았어도 200(false)입니다.")
    @SecurityRequirement(name = SwaggerConfig.BEARER_AUTH)
    @ApiResponses({
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "COMMON200 - 조회 성공"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "AUTH401_2 - 토큰 없음 / AUTH401_3 - 유효하지 않은 토큰 / AUTH401_4 - 만료된 토큰")
    })
    @GetMapping("/favorites/{movieId}")
    public ResponseEntity<ApiResponse<FavoriteStatusResponse>> getStatus(
            @RequestAttribute(AuthInterceptor.MEMBER_ID) Long memberId,
            @PathVariable Long movieId
    ) {
        FavoriteStatusResponse response = favoriteService.getStatus(memberId, movieId);
        return ResponseEntity.ok(ApiResponse.ok("즐겨찾기 여부를 조회했습니다.", response));
    }

    // 평점 삭제와 마찬가지로 공통 응답 형식을 지키기 위해 204 대신 200 + result null 을 씁니다
    @Operation(summary = "즐겨찾기 해제", description = "해당 영화를 내 즐겨찾기에서 해제합니다. 토큰 필요. 성공 시 result는 null입니다.")
    @SecurityRequirement(name = SwaggerConfig.BEARER_AUTH)
    @ApiResponses({
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "COMMON200 - 해제 성공"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "AUTH401_2 - 토큰 없음 / AUTH401_3 - 유효하지 않은 토큰 / AUTH401_4 - 만료된 토큰"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "FAVORITE404_1 - 즐겨찾기한 영화를 찾을 수 없음")
    })
    @DeleteMapping("/favorites/{movieId}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @RequestAttribute(AuthInterceptor.MEMBER_ID) Long memberId,
            @PathVariable Long movieId
    ) {
        favoriteService.delete(memberId, movieId);
        return ResponseEntity.ok(ApiResponse.ok("즐겨찾기를 해제했습니다.", null));
    }
}
