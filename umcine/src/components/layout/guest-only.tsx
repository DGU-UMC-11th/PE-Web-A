"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthHydrated } from "@/hooks/use-auth-hydrated";
import { useAuthStore } from "@/stores/auth-store";

/**
 * 로그인하지 않은 사용자만 볼 수 있는 화면(로그인)을 감싼다.
 * 저장된 토큰을 불러오기 전에는 그리지 않고, 이미 로그인했으면 홈으로 replace한다.
 */
export function GuestOnly({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isAuthHydrated = useAuthHydrated();
  const accessToken = useAuthStore((state) => state.accessToken);
  const shouldRedirect = isAuthHydrated && Boolean(accessToken);

  useEffect(() => {
    if (shouldRedirect) router.replace("/");
  }, [shouldRedirect, router]);

  if (!isAuthHydrated || accessToken) return null;

  return children;
}
