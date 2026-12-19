import { LoginPage } from "@/screens/auth/login-page";
import { AuthGuard } from "../auth-guard";

export default function Page() {
  return (
    <AuthGuard requireAuth={false}>
      <LoginPage />
    </AuthGuard>
  );
}
