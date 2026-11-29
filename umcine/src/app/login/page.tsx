import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { GuestOnly } from "@/components/layout/guest-only";

export const metadata: Metadata = {
  title: "로그인",
};

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      {/* 이미 로그인했으면 폼을 그리지 않고 홈으로 보낸다. */}
      <GuestOnly>
        <LoginForm />
      </GuestOnly>
    </main>
  );
}
