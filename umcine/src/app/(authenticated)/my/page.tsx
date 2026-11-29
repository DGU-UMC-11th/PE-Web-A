import type { Metadata } from "next";
import Link from "next/link";
import { MyFavoritesSection, MyInfoSection } from "@/components/my/my-page-sections";

export const metadata: Metadata = {
  title: "내 정보",
};

export default function MyPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-20">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[38px]/[44px] font-bold tracking-[-1.71px] text-ink">내 정보</h1>
        <Link
          href="/my/edit"
          className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-lg bg-brand px-4 text-sm/[17px] font-extrabold whitespace-nowrap text-white"
        >
          정보 수정
        </Link>
      </div>

      <MyInfoSection />
      <MyFavoritesSection />
    </main>
  );
}
