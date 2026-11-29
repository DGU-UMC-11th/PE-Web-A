import "server-only";
export function getTmdbEnv() {
 const tmdbApiBaseUrl = process.env.TMDB_API_BASE_URL || "https://api.themoviedb.org/3";
 const tmdbAccessToken = process.env.TMDB_ACCESS_TOKEN?.trim();
 if (!tmdbAccessToken) throw new Error("TMDB 환경 변수를 설정해 주세요.");
 return { tmdbApiBaseUrl, tmdbAccessToken };
}
