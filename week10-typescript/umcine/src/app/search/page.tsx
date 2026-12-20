import { Suspense } from "react";
import { SearchPage } from "../../features/movies/search-page";
export const metadata = { title: "영화 검색" };
export default function Page() { return <Suspense fallback={<p className="p-8" role="status">불러오는 중이에요.</p>}><SearchPage /></Suspense>; }
