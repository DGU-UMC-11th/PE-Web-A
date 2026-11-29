import { Suspense } from 'react';
import { MyPage } from '../../../screens/members/my-page';
export const metadata = { title: '내 정보' };
export default function Page() { return <Suspense fallback={<p role="status" className="p-12">불러오는 중이에요.</p>}><MyPage /></Suspense>; }
