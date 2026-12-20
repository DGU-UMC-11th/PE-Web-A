import { Suspense } from "react";
import { MovieDetailPage } from "../../../features/movies/movie-detail-page";
export const metadata = { title: "영화 상세" };
export default function Page() { return <Suspense fallback={<p className="p-8" role="status">불러오는 중이에요.</p>}><MovieDetailPage /></Suspense>; }
