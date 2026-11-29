"use client";

import { usePathname } from "next/navigation";
import { HeaderNavLinks } from "@/components/layout/header-nav-links";

/**
 * 현재 경로를 읽어 활성 메뉴를 표시하는 헤더 메뉴.
 * usePathname은 동적 라우트(/movies/[movieId])에서 요청 시점에야 값이 정해지므로
 * Header에서 <Suspense>로 감싼다.
 */
export function HeaderNav() {
  const pathname = usePathname();
  return <HeaderNavLinks pathname={pathname} />;
}
