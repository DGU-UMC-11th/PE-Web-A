"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetail } from "../../api/movies/get-movie-detail";
import { FavoriteButton } from "../../components/movies/favorite-button";
import { MyRating } from "../../components/movies/my-rating";
import { MovieImage } from "../../components/movies/movie-image";
import { StatusMessage } from "../../components/status-message";
import { formatRuntime } from "../../utils/movies/format-runtime";
import { getMovieDetailErrorMessage } from "../../utils/movies/get-movie-detail-error-message";
import { getTmdbBackdropUrl, getTmdbPosterUrl } from "../../utils/movies/tmdb-image";

interface MovieDetailPageProps {
  movieId: string;
}

// 9주차: useParams 대신 page.tsx에서 movieId를 받아요.
export function MovieDetailPage({ movieId }: MovieDetailPageProps) {
  const parsedMovieId = Number(movieId);
  const isValidMovieId = Number.isInteger(parsedMovieId) && parsedMovieId > 0;

  const movieDetailQuery = useQuery({
    queryKey: ["movies", "detail", parsedMovieId],
    queryFn: () => getMovieDetail(parsedMovieId),
    enabled: isValidMovieId,
    staleTime: 30 * 1000,
  });

  if (!isValidMovieId) {
    return <StatusMessage message="올바르지 않은 영화 번호예요." tone="error" />;
  }

  if (movieDetailQuery.isPending) {
    return <StatusMessage message="영화 정보를 불러오는 중이에요." />;
  }

  if (movieDetailQuery.isError) {
    return (
      <StatusMessage message={getMovieDetailErrorMessage(movieDetailQuery.error)} tone="error" />
    );
  }

  const movie = movieDetailQuery.data;

  return (
    <main>
      <div className="relative h-80 w-full">
        <MovieImage
          src={getTmdbBackdropUrl(movie.backdrop_path)}
          alt=""
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" aria-hidden="true" />
      </div>

      <div className="mx-auto -mt-32 flex max-w-5xl flex-col gap-8 px-8 sm:flex-row">
        <MovieImage
          src={getTmdbPosterUrl(movie.poster_path)}
          alt={`${movie.title} 포스터`}
          className="relative aspect-[2/3] w-48 shrink-0 rounded-lg shadow-lg"
        />
        <div className="relative flex flex-col gap-2 pt-4 sm:pt-36">
          <Link href="/" className="text-sm text-neutral-500 underline">
            ← 영화 목록
          </Link>
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-neutral-500">{movie.original_title}</p>
          <p>{movie.release_date || "개봉일 정보 없음"}</p>
          <p>{movie.genres.map((genre) => genre.name).join(", ") || "장르 정보 없음"}</p>
          <p>{formatRuntime(movie.runtime)}</p>
          {movie.tagline && <h2 className="mt-4 text-xl font-bold">{movie.tagline}</h2>}
          <p className="leading-relaxed">{movie.overview || "줄거리 정보가 없어요."}</p>

          {/* 8주차: 서버 즐겨찾기와 내 평점 */}
          <FavoriteButton movieId={movie.id} />
          <MyRating movieId={movie.id} />
        </div>
      </div>
    </main>
  );
}