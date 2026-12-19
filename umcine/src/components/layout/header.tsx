"use client";

import Link from "next/link";
import { useMeQuery } from "../../hooks/use-me-query";

export function Header() {
  const { accessToken, meQuery } = useMeQuery();

  return (
    <header>
      <Link href="/">영화</Link>
      <Link href="/search">검색</Link>
      {!accessToken ? (
        <Link href="/login">로그인</Link>
      ) : meQuery.isLoading ? (
        <span
          role="status"
          aria-label="내 정보 불러오는 중"
          className="inline-block h-10 w-24 animate-pulse rounded-lg bg-gray-200"
        />
      ) : (
        <Link href="/mypage">마이페이지</Link>
      )}
    </header>
  );
}
