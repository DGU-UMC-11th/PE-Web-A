import { Suspense } from "react";
import { MovieListPage } from "../features/movies/movie-list-page";
export const metadata = { title: "영화 목록" };
export default function Page() { return <Suspense fallback={<p className="p-8" role="status">불러오는 중이에요.</p>}><MovieListPage /></Suspense>; }
