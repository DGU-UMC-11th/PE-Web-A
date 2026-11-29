import Link from "next/link";
import { cn } from "@/utils/cn";

const navItemClassName = "underline-offset-4";
const activeNavItemClassName = "text-ink underline";
const inactiveNavItemClassName = "text-muted";

interface HeaderNavLinksProps {
  // 현재 경로. 아직 모르면(정적 셸) null이고 모든 메뉴를 비활성으로 그린다.
  pathname: string | null;
}

/**
 * 헤더의 주요 메뉴 마크업. 현재 경로에 맞는 메뉴에 밑줄을 그린다.
 * 훅을 쓰지 않으므로 서버(Suspense fallback)와 클라이언트(HeaderNav) 양쪽에서 쓴다.
 */
export function HeaderNavLinks({ pathname }: HeaderNavLinksProps) {
  const isMoviesActive = pathname === "/" || Boolean(pathname?.startsWith("/movies/"));
  const isSearchActive = pathname === "/search";
  // /my와 그 하위 경로(/my/edit)에서 활성
  const isMyActive = pathname === "/my" || Boolean(pathname?.startsWith("/my/"));

  return (
    <nav aria-label="주요 메뉴" className="flex items-center gap-3 text-sm/[17px] font-bold whitespace-nowrap sm:gap-[30px]">
      <Link
        href="/"
        className={cn(
          navItemClassName,
          isMoviesActive ? activeNavItemClassName : inactiveNavItemClassName,
        )}
      >
        영화
      </Link>
      <Link
        href="/search"
        className={cn(
          navItemClassName,
          isSearchActive ? activeNavItemClassName : inactiveNavItemClassName,
        )}
      >
        검색
      </Link>
      <Link
        href="/my"
        className={cn(
          navItemClassName,
          isMyActive ? activeNavItemClassName : inactiveNavItemClassName,
        )}
      >
        내 정보
      </Link>
    </nav>
  );
}
