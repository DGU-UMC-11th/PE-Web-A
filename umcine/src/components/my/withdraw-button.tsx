"use client";

/**
 * 회원 탈퇴 버튼. 탈퇴 API는 아직 없어 확인 창만 띄운다.
 */
export function WithdrawButton() {
  const handleWithdraw = () => {
    window.confirm("정말 탈퇴할까요? 탈퇴하면 복구할 수 없어요.");
  };

  return (
    <button
      type="button"
      onClick={handleWithdraw}
      className="h-[42px] shrink-0 cursor-pointer self-start rounded-lg border border-red-500 bg-white px-4 text-sm/[17px] font-bold whitespace-nowrap text-red-500 sm:self-auto"
    >
      회원 탈퇴
    </button>
  );
}
