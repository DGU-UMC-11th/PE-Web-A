'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../stores/auth-store';
import { useAuthReady } from '../../app/providers';
/** 저장된 세션 복구 후 인증 여부를 판단한다. */
export function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
 const token = useAuthStore(state => state.accessToken);
 const ready = useAuthReady();
 const router = useRouter();
 useEffect(() => { if (ready && !token) router.replace('/login'); }, [ready, token, router]);
 return ready && token ? children : <main className="p-12" role="status">로그인 상태를 확인하고 있어요.</main>;
}
