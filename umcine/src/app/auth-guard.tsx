"use client";

import { useContext, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { AuthHydrationContext } from "./providers";

export function AuthGuard({
  children,
  requireAuth,
}: {
  children: ReactNode;
  requireAuth: boolean;
}) {
  const router = useRouter();
  const hydrated = useContext(AuthHydrationContext);
  const accessToken = useAuthStore((state) => state.accessToken);
  const canView = Boolean(accessToken) === requireAuth;

  useEffect(() => {
    if (hydrated && !canView) {
      router.replace(requireAuth ? "/login" : "/");
    }
  }, [canView, hydrated, requireAuth, router]);

  return hydrated && canView ? children : null;
}
