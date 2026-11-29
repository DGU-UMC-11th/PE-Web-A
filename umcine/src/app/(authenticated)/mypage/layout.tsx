import type { ReactNode } from "react";
import { AuthGuard } from "../../auth-guard";

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthGuard requireAuth>{children}</AuthGuard>;
}
