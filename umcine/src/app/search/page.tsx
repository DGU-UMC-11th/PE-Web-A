import type { Metadata } from "next";
import { Suspense } from "react";
import { MovieSearch } from "@/components/movies/movie-search";

export const metadata: Metadata = {
  title: "영화 검색",
};

/**
 * /search?query=...
 * MovieSearch가 useSearchParams로 요청 시점의 query를 읽으므로 <Suspense>로 감싼다.
 * 빌드 때는 fallback이 정적 셸에 들어가고, 요청이 오면 실제 검색 화면으로 채워진다.
 */
export default function SearchPage() {
  return (
    <Suspense fallback={<main className="flex flex-1 flex-col" />}>
      <MovieSearch />
    </Suspense>
  );
}
