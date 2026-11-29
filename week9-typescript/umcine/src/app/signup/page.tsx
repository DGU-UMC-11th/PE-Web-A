import { Suspense } from "react";
import { SignupPage } from "../../features/auth/signup-page";
export const metadata = { title: "회원가입" };
export default function Page() { return <Suspense fallback={<p className="p-8" role="status">불러오는 중이에요.</p>}><SignupPage /></Suspense>; }
