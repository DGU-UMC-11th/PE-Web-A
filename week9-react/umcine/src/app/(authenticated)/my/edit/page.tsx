import { Suspense } from 'react';
import { EditProfilePage } from '../../../../screens/members/edit-profile-page';
export const metadata = { title: '내 정보 수정' };
export default function Page() { return <Suspense fallback={<p role="status" className="p-12">불러오는 중이에요.</p>}><EditProfilePage /></Suspense>; }
