# 로컬에서 ./gradlew bootJar 로 만든 jar를 복사해서 실행합니다 (이미지 안에서 빌드하지 않음)
# eclipse-temurin:21-jre 는 amd64/arm64 멀티 아키텍처 이미지입니다
FROM eclipse-temurin:21-jre

WORKDIR /app

COPY build/libs/*.jar app.jar

EXPOSE 8080

# exec 형식으로 실행해야 java가 PID 1이 되어 SIGTERM을 직접 받고 graceful shutdown이 동작합니다
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
