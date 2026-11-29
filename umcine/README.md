# UMCine

## 필수 미션 · UMCine

프로젝트 루트에서 실행합니다. 개발 서버 주소는 `http://localhost:5173`입니다.

```sh
pnpm install
pnpm dev
```

프로덕션 빌드는 `pnpm build`, 빌드 실행은 `pnpm start`를 사용합니다.

기존 `.env.local`의 `VITE_API_BASE_URL`, `VITE_TMDB_API_BASE_URL`, `VITE_TMDB_ACCESS_TOKEN`을 사용합니다. 회원과 즐겨찾기, 평점 기능은 `VITE_API_BASE_URL`에 설정된 UMCine 백엔드가 필요합니다.
