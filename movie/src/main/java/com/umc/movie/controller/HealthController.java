package com.umc.movie.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * ALB 대상 그룹 헬스 체크용 엔드포인트.
 * DB를 조회하지 않으므로 DB 상태와 무관하게 앱 프로세스가 살아있는지만 확인합니다.
 * 로그인 없이 호출할 수 있도록 WebConfig에서 인터셉터 대상에서 제외되어 있습니다.
 */
@RestController
public class HealthController {

    @GetMapping("/health")
    public String health() {
        return "ok";
    }
}
