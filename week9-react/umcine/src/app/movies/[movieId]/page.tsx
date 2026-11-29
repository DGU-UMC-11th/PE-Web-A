import { Suspense } from 'react';
import { MovieDetailPage } from '../../../screens/movies/movie-detail-page';
export const metadata = { title: '영화 상세' };
export default function Page() { return <Suspense fallback={<p role="status" className="p-12">불러오는 중이에요.</p>}><MovieDetailPage /></Suspense>; }
