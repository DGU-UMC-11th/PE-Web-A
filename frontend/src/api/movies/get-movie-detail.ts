import { getTmdbClient } from "../tmdb-client";
import type { TmdbMovieDetail } from "./models";

type GetMovieDetailResponse = TmdbMovieDetail;

function getMovieDetail(movieId: number) {
  return getTmdbClient().get(`movie/${movieId}`)
    .json<GetMovieDetailResponse>();
}

export { getMovieDetail, type GetMovieDetailResponse };