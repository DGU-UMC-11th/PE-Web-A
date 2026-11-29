// src/main/java/com/umc/movie/controller/AuthController.java
package com.umc.movie.controller;

import com.umc.movie.dto.ApiResponse;
import com.umc.movie.dto.LoginRequest;
import com.umc.movie.dto.LoginResponse;
import com.umc.movie.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// 공개 API이므로 @SecurityRequirement(자물쇠)를 붙이지 않습니다
@Tag(name = "Auth", description = "로그인 / 토큰 발급 API")
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @Operation(
            summary = "로그인",
            description = "이메일과 비밀번호로 로그인하고 Access Token(JWT)을 발급받습니다. "
                    + "발급받은 토큰은 인증이 필요한 API 호출 시 `Authorization: Bearer {토큰}` 헤더로 보냅니다. "
                    + "가입되지 않은 이메일과 틀린 비밀번호는 보안을 위해 같은 응답(AUTH401_1)으로 처리합니다."
    )
    @ApiResponses({
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "200", description = "로그인 성공",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "COMMON200",
                            value = """
                                    {"isSuccess": true, "code": "COMMON200", "message": "로그인에 성공했습니다.",
                                     "result": {"nickname": "팝콘", "accessToken": "eyJhbGciOiJIUzI1NiJ9..."}}"""))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "400", description = "COMMON4001 - 요청 값 검증 실패 (이메일/비밀번호 누락, 이메일 형식 오류)",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "COMMON4001",
                            value = """
                                    {"isSuccess": false, "code": "COMMON4001", "message": "이메일 형식이 올바르지 않습니다.", "result": null}"""))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "401", description = "AUTH401_1 - 이메일 또는 비밀번호 불일치",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "AUTH401_1",
                            value = """
                                    {"isSuccess": false, "code": "AUTH401_1", "message": "이메일 또는 비밀번호가 올바르지 않습니다.", "result": null}""")))
    })
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(
            @RequestBody @Valid LoginRequest request
    ) {
        LoginResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.ok("로그인에 성공했습니다.", response));
    }
}
