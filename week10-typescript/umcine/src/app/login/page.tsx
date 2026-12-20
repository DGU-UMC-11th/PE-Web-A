import { Suspense } from "react";
import { LoginPage } from "../../features/auth/login-page";
export const metadata = { title: "로그인" };
export default function Page() { return <Suspense fallback={<p className="p-8" role="status">불러오는 중이에요.</p>}><LoginPage /></Suspense>; }
