import type { Metadata } from "next";
import { MyEditForm } from "@/components/my/my-edit-form";
import { WithdrawButton } from "@/components/my/withdraw-button";

export const metadata: Metadata = {
  title: "내 정보 수정",
};

export default function MyEditPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-20">
      <MyEditForm />

      <section className="mt-12 flex flex-col gap-4 rounded-lg border border-red-500 bg-red-50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-base/[19px] font-bold text-red-500">회원 탈퇴</h2>
          <p className="text-xs/[18px] break-keep text-red-500">
            탈퇴하면 작성한 평점, 후기와 즐겨찾기가 모두 삭제되며 복구할 수 없습니다.
          </p>
        </div>
        <WithdrawButton />
      </section>
    </main>
  );
}
