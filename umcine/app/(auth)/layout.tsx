"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../src/stores/auth-store";


export default function AuthLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !accessToken) {
      router.push("/login");
    }
  }, [isMounted, accessToken, router]);

  if (!isMounted || !accessToken) return null;

  return children;
}