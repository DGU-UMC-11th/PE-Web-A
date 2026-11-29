import { Suspense } from 'react';
import { MovieListPage } from '../screens/movies/movie-list-page';
export const metadata = { title: '영화' };
export default function Page() { return <Suspense fallback={<p role="status" className="p-12">불러오는 중이에요.</p>}><MovieListPage /></Suspense>; }
