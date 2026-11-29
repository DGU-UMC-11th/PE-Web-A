import { Suspense } from 'react';
import { SignupPage } from '../../screens/auth/signup-page';
export const metadata = { title: '회원가입' };
export default function Page() { return <Suspense fallback={<p role="status" className="p-12">불러오는 중이에요.</p>}><SignupPage /></Suspense>; }
