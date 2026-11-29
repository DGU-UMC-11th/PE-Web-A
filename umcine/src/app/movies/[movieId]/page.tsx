import type { Metadata } from "next";
import { Suspense } from "react";
import { MovieDetail } from "@/components/movies/movie-detail";

export const metadata: Metadata = {
  title: "영화 상세",
};

interface MovieDetailPageProps {
  params: Promise<{ movieId: string }>;
}

/**
 * /movies/[movieId]
 * params는 요청 시점에야 알 수 있는 값이라 Cache Components에서는 <Suspense> 안에서 읽는다.
 * 빌드 때는 fallback까지 정적 셸로 만들어 두고, 요청이 오면 영화 상세를 채워 스트리밍한다.
 */
export default function MovieDetailPage({ params }: MovieDetailPageProps) {
  return (
    <Suspense fallback={<MovieDetailFallback />}>
      <MovieDetailContent params={params} />
    </Suspense>
  );
}

async function MovieDetailContent({ params }: MovieDetailPageProps) {
  const { movieId } = await params;
  return <MovieDetail movieId={movieId} />;
}

function MovieDetailFallback() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 text-muted lg:px-20">
      영화 정보를 불러오는 중이에요.
    </main>
  );
}
