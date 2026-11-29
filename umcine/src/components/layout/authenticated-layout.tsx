"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthHydrated } from "@/hooks/use-auth-hydrated";
import { useAuthStore } from "@/stores/auth-store";

/**
 * 로그인 전용 페이지(/my, /my/edit)를 감싸는 가드.
 * 서버는 localStorage를 읽을 수 없으므로, 저장된 토큰을 불러온 뒤 클라이언트에서 판단한다.
 * - 토큰을 불러오기 전(서버 HTML 포함): 아무것도 그리지 않아 보호된 화면이 잠깐 보이지 않는다.
 * - 토큰이 없으면: /login으로 replace (뒤로 가기로 다시 돌아오지 않게)
 * - 보는 중 401로 토큰이 지워져도 같은 effect가 다시 돌아 로그인 화면으로 보낸다.
 */
export function AuthenticatedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isAuthHydrated = useAuthHydrated();
  const accessToken = useAuthStore((state) => state.accessToken);
  const shouldRedirect = isAuthHydrated && !accessToken;

  useEffect(() => {
    if (shouldRedirect) router.replace("/login");
  }, [shouldRedirect, router]);

  if (!isAuthHydrated || !accessToken) return null;

  return children;
}
