"use client";

import Link from "next/link";
import { useAuthHydrated } from "@/hooks/use-auth-hydrated";
import { useMeQuery } from "@/hooks/use-me-query";
import { useAuthStore } from "@/stores/auth-store";

const authButtonClassName =
  "inline-flex h-[42px] min-w-[71px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white bg-brand px-4 text-sm/[17px] font-extrabold whitespace-nowrap text-white";

/**
 * 로그인 상태에 따라 로그인 / 마이페이지 버튼을 보여준다.
 * 저장된 토큰을 아직 불러오지 않았으면(서버 HTML 포함) 로딩 자리만 그려 버튼이 바뀌며 깜빡이지 않게 한다.
 */
export function HeaderAuthButton() {
  const isAuthHydrated = useAuthHydrated();
  const accessToken = useAuthStore((state) => state.accessToken);
  const meQuery = useMeQuery();

  if (!isAuthHydrated || (accessToken && meQuery.isLoading)) {
    return (
      <span
        aria-label="내 정보를 불러오는 중"
        className="h-[42px] w-[95px] shrink-0 animate-pulse rounded-lg bg-line"
      />
    );
  }

  if (!accessToken) {
    return (
      <Link href="/login" className={authButtonClassName}>
        로그인
      </Link>
    );
  }

  return (
    <Link href="/my" className={authButtonClassName}>
      마이페이지
    </Link>
  );
}
