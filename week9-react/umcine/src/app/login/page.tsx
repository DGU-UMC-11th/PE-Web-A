import { Suspense } from 'react';
import { LoginPage } from '../../screens/auth/login-page';
export const metadata = { title: '로그인' };
export default function Page() { return <Suspense fallback={<p role="status" className="p-12">불러오는 중이에요.</p>}><LoginPage /></Suspense>; }
