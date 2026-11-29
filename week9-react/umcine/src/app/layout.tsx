import type { Metadata } from 'next';
import { Providers } from './providers';
import { AppLayout } from '../components/layout/app-layout';
import '../index.css';
export const metadata: Metadata = { title: { default: 'UMCine', template: '%s | UMCine' }, description: '영화를 찾고 즐겨찾기와 평점을 기록하세요.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="ko"><body><Providers><AppLayout>{children}</AppLayout></Providers></body></html>;
}
