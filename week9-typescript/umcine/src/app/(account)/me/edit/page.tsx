import { Suspense } from "react";
import { EditProfilePage } from "../../../../features/account/profile-page";
export const metadata = { title: "내 정보 수정" };
export default function Page() { return <Suspense fallback={<p className="p-8" role="status">불러오는 중이에요.</p>}><EditProfilePage /></Suspense>; }
