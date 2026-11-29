const tmdbApiBaseUrl = process.env.VITE_TMDB_API_BASE_URL;
const tmdbAccessToken = process.env.VITE_TMDB_ACCESS_TOKEN;

if (!tmdbApiBaseUrl || !tmdbAccessToken) {
  throw new Error("TMDB 환경 변수가 필요해요.");
}


export const env = {
  apiBaseUrl: process.env.VITE_API_BASE_URL || "",
  tmdbApiBaseUrl,
  tmdbAccessToken,
};