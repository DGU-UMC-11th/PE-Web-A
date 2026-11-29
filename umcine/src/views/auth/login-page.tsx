"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useLoginMutation } from "../../hooks/use-login-mutation";
import { useAuthStore } from "../../stores/auth-store";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [form, setForm] = useState({ email: "", password: "" });

  // 원래 routes/login.tsx의 beforeLoad 역할: 이미 로그인했으면 홈으로
  useEffect(() => {
    if (accessToken) {
      router.push("/");
    }
  }, [accessToken, router]);

  const loginMutation = useLoginMutation();
  const canSubmit = EMAIL_REGEX.test(form.email.trim()) && form.password.length > 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit || loginMutation.isPending) return;

    loginMutation.mutate({
      email: form.email.trim(),
      password: form.password,
    });
  };

  return (
    <main className="mx-auto max-w-md px-8 py-12">
      <h1 className="mb-8 text-2xl font-bold">로그인</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          placeholder="이메일"
          className="rounded border border-neutral-300 px-4 py-2"
        />
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          placeholder="비밀번호"
          className="rounded border border-neutral-300 px-4 py-2"
        />
        <button
          type="submit"
          disabled={!canSubmit || loginMutation.isPending}
          className="rounded bg-neutral-900 py-3 font-bold text-white disabled:opacity-40"
        >
          {loginMutation.isPending ? "로그인 중" : "로그인"}
        </button>
      </form>

      <Link href="/signup" className="mt-6 block text-center text-sm underline">
        회원가입
      </Link>
    </main>
  );
}