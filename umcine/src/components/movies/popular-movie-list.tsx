"use client";

import { useQuery } from "@tanstack/react-query";
import { getMovies } from "@/api/movies/get-movies";
import MovieGrid from "@/components/movies/movie-grid";

/**
 * 인기 영화 목록. 제목 등 고정된 부분은 page.tsx(Server Component)가 그리고,
 * TMDB 요청과 로딩·오류 상태만 여기서 처리한다.
 * 북마크 상태는 서버 즐겨찾기 목록으로 판단한다.
 */
export function PopularMovieList() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["movies", "list", { page: 1 }],
    queryFn: () => getMovies({ page: 1 }),
  });

  if (isPending) return <p className="text-muted">영화 목록을 불러오는 중이에요.</p>;
  if (isError) return <p className="text-muted">영화 목록을 불러오지 못했어요.</p>;
  if (data.results.length === 0) return <p className="text-muted">조건에 맞는 영화가 없어요.</p>;

  return <MovieGrid movies={data.results} />;
}
