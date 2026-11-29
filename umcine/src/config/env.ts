// 9주차: Vite의 import.meta.env.VITE_ → Next.js의 process.env.NEXT_PUBLIC_
// 브라우저에서도 써야 하는 값이라 NEXT_PUBLIC_으로 시작해야 해요.
const tmdbApiBaseUrl = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
const tmdbAccessToken = process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN;
// 7주차: 우리 백엔드(Spring) 서버 주소
const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";

if (!tmdbApiBaseUrl || !tmdbAccessToken) {
  throw new Error("TMDB 환경 변수가 필요해요.");
}

export const env = {
  tmdbApiBaseUrl,
  tmdbAccessToken,
  apiBaseUrl,
};