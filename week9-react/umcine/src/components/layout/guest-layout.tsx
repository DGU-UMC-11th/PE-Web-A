'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../stores/auth-store';
import { useAuthReady } from '../../app/providers';
/** 인증 복구가 끝나면 로그인한 사용자를 홈으로 돌려보낸다. */
export function GuestLayout({ children }: { children: React.ReactNode }) {
 const ready = useAuthReady();
 const token = useAuthStore(state => state.accessToken);
 const router = useRouter();
 useEffect(() => { if (ready && token) router.replace('/'); }, [ready, token, router]);
 return ready && !token ? children : <main className="p-12" role="status">로그인 상태를 확인하고 있어요.</main>;
}
