import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/common/icon";
import { HeaderAuthButton } from "@/components/layout/header-auth-button";
import { HeaderNav } from "@/components/layout/header-nav";
import { HeaderNavLinks } from "@/components/layout/header-nav-links";

/**
 * 로고, 내비게이션 메뉴, 검색 버튼, 로그인 버튼을 보여주는 상단 헤더
 * 현재 경로(HeaderNav)와 로그인 상태(HeaderAuthButton)에 따라 바뀌는 부분만 클라이언트 컴포넌트다.
 */
export function Header() {
  return (
    <header className="w-full border-b border-line bg-white">
      <div className="mx-auto flex h-[91px] max-w-[1440px] items-center justify-between px-4 lg:px-20">
        <div className="flex items-center gap-4 sm:gap-[42px]">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg border-2 border-ink">
              <Icon name="movie" className="size-6 text-ink" />
            </span>
            <span className="hidden text-xl/6 font-black tracking-[-0.7px] text-ink sm:block">UMCine</span>
          </Link>

          {/* 정적 셸에는 활성 표시 없는 메뉴가 들어가고, 요청 시점에 현재 경로로 바뀐다. */}
          <Suspense fallback={<HeaderNavLinks pathname={null} />}>
            <HeaderNav />
          </Suspense>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/search"
            aria-label="검색"
            className="flex size-[42px] shrink-0 items-center justify-center rounded-lg border border-line bg-white"
          >
            <Icon name="search" className="size-6 text-muted" />
          </Link>
          <HeaderAuthButton />
        </div>
      </div>
    </header>
  );
}
