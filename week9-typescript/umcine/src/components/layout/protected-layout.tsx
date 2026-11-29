"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuthStore } from "../../stores/auth-store";
import { useMe } from "../../hooks/use-account";
import { useHydrated } from "../providers";

export function ProtectedLayout({ children }: { children: ReactNode }) {
  const { accessToken } = useAuthStore();
  const ready = useHydrated();
  const router = useRouter();
  const me = useMe();
  useEffect(() => { if (ready && !accessToken) router.replace("/login"); }, [ready, accessToken, router]);
  if (!ready || !accessToken || me.isPending) return <p role="status" className="p-8">내 정보를 확인하고 있어요.</p>;
  if (me.isError) return <p role="alert" className="p-8">내 정보를 불러오지 못했어요. <button onClick={() => void me.refetch()}>다시 시도</button></p>;
  return children;
}
