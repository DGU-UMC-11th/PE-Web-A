import { Suspense } from "react";
import { MovieDetailPage } from "../../../src/views/movies/movie-detail-page";

interface MovieDetailProps {
  params: Promise<{ movieId: string }>;
}

export default function MovieDetail({ params }: MovieDetailProps) {
  return (
    <Suspense fallback={<p className="p-8">영화 정보를 불러오는 중이에요.</p>}>
      <MovieDetailScreen params={params} />
    </Suspense>
  );
}

async function MovieDetailScreen({ params }: MovieDetailProps) {
  const { movieId } = await params;

  return <MovieDetailPage movieId={movieId} />;
}