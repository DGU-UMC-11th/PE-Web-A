// NEXT_PUBLIC_ 변수는 빌드 시점에 코드에 그대로 박히므로 process.env.NEXT_PUBLIC_*를 직접 읽어야 한다.
// (구조 분해나 동적 key로 읽으면 브라우저 번들에서 undefined가 된다)
const tmdbApiBaseUrl = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
const tmdbAccessToken = process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN;

if (!tmdbApiBaseUrl || !tmdbAccessToken) {
  throw new Error("TMDB 환경 변수가 필요해요.");
}

export const env = {
  tmdbApiBaseUrl,
  tmdbAccessToken,
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
};
