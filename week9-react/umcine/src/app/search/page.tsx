import { Suspense } from 'react';
import { SearchPage } from '../../screens/movies/search-page';
export const metadata = { title: '영화 검색' };
export default function Page() { return <Suspense fallback={<p role="status" className="p-12">불러오는 중이에요.</p>}><SearchPage /></Suspense>; }
