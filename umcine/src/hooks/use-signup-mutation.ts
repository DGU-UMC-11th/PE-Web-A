import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { signup } from "../api/members/signup";

export function useSignupMutation() {
  const router = useRouter();

  return useMutation({
    mutationFn: signup,
    onSuccess: (response) => {
      alert(
        response.message ||
          (response.isSuccess
            ? "회원가입이 완료됐어요."
            : "회원가입에 실패했어요."),
      );
      if (response.isSuccess) {
        router.push("/login");
      }
    },
    onError: () => {
      alert("회원가입에 실패했어요. 다시 시도해 주세요.");
    },
  });
}
