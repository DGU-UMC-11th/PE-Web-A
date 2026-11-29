import type { Metadata } from "next";
import { PopularMovieList } from "@/components/movies/popular-movie-list";

export const metadata: Metadata = {
  // 루트 layout과 같은 segment라 title.template이 적용되지 않으므로 직접 지정한다.
  title: { absolute: "영화 목록 | UMCine" },
  description: "TMDB 인기 영화 목록",
};

/**
 * 영화 목록을 보여주는 페이지
 */
export default function MovieListPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-20">
      <h1 className="mb-6 text-[38px]/[44px] font-bold tracking-[-1.71px] text-ink">영화 목록</h1>
      <PopularMovieList />
    </main>
  );
}
