import ky from "ky";

const tmdbClient = ky.create({ prefix: "/api/tmdb/" });

export function getTmdbClient() {
  return tmdbClient;
}
