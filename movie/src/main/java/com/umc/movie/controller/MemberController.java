// src/main/java/com/umc/movie/controller/MemberController.java
package com.umc.movie.controller;

import com.umc.movie.dto.ApiResponse;
import com.umc.movie.dto.EmailCheckResponse;
import com.umc.movie.dto.MemberInfoResponse;
import com.umc.movie.dto.MemberResponse;
import com.umc.movie.dto.MemberUpdateRequest;
import com.umc.movie.dto.NicknameCheckResponse;
import com.umc.movie.dto.SignUpRequest;
import com.umc.movie.interceptor.AuthInterceptor;
import com.umc.movie.service.MemberService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Member", description = "회원 API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/members")
public class MemberController {

    private final MemberService memberService;

    // 고정 경로(/me)는 변수 경로보다 위에 둡니다
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<MemberInfoResponse>> getMyInfo(
            // 인터셉터가 request.setAttribute("memberId", ...)로 담아둔 값을 꺼냅니다
            @RequestAttribute(AuthInterceptor.MEMBER_ID) Long memberId
    ) {
        MemberInfoResponse response = memberService.getMyInfo(memberId);
        return ResponseEntity.ok(ApiResponse.ok("회원 정보를 조회했습니다.", response));
    }

    @PatchMapping("/me")
    public ResponseEntity<ApiResponse<MemberInfoResponse>> updateMyInfo(
            @RequestAttribute(AuthInterceptor.MEMBER_ID) Long memberId,
            @RequestBody @Valid MemberUpdateRequest request
    ) {
        MemberInfoResponse response = memberService.updateMyInfo(memberId, request);
        return ResponseEntity.ok(ApiResponse.ok("회원 정보를 수정했습니다.", response));
    }

    @GetMapping("/nickname/{nickname}")
    public NicknameCheckResponse checkNickname(@PathVariable String nickname) {
        return memberService.checkNickname(nickname);
    }

    @GetMapping("/email/{email}")
    public EmailCheckResponse checkEmail(@PathVariable String email) {
        return memberService.checkEmail(email);
    }

    // 공개 API이므로 @SecurityRequirement(자물쇠)를 붙이지 않습니다
    @Operation(
            summary = "회원가입",
            description = "이메일, 비밀번호, 닉네임으로 회원가입합니다. 토큰 없이 호출할 수 있습니다. "
                    + "비밀번호는 대문자/소문자/숫자/특수문자를 포함한 8자 이상, 닉네임은 2~12자여야 하며 "
                    + "비밀번호는 해시되어 저장되고 응답에 포함되지 않습니다."
    )
    @ApiResponses({
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "201", description = "회원가입 성공",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "COMMON201",
                            value = """
                                    {"isSuccess": true, "code": "COMMON201", "message": "회원가입에 성공했습니다.",
                                     "result": {"memberId": 1, "email": "popcorn@umc.com", "nickname": "팝콘"}}"""))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "400", description = "COMMON4001 - 요청 값 검증 실패 (필수값 누락, 이메일 형식, 비밀번호 규칙, 닉네임 길이)",
                    content = @Content(mediaType = "application/json", examples = @ExampleObject(
                            name = "COMMON4001",
                            value = """
                                    {"isSuccess": false, "code": "COMMON4001", "message": "비밀번호는 대문자/소문자/숫자/특수문자를 포함한 8자 이상이어야 합니다.", "result": null}"""))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "409", description = "COMMON4092 - 이메일 또는 닉네임 중복 / COMMON4091 - 동시 요청으로 DB 유니크 제약 위반",
                    content = @Content(mediaType = "application/json", examples = {
                            @ExampleObject(name = "COMMON4092 (이메일 중복)", value = """
                                    {"isSuccess": false, "code": "COMMON4092", "message": "이미 사용 중인 이메일입니다.", "result": null}"""),
                            @ExampleObject(name = "COMMON4092 (닉네임 중복)", value = """
                                    {"isSuccess": false, "code": "COMMON4092", "message": "이미 사용 중인 닉네임입니다.", "result": null}"""),
                            @ExampleObject(name = "COMMON4091 (DB 제약 위반)", value = """
                                    {"isSuccess": false, "code": "COMMON4091", "message": "이미 존재하는 데이터입니다.", "result": null}""")
                    }))
    })
    @PostMapping
    public ResponseEntity<ApiResponse<MemberResponse>> signUp(@Valid @RequestBody SignUpRequest request) {
        MemberResponse response = memberService.signUp(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created("회원가입에 성공했습니다.", response));
    }
}
