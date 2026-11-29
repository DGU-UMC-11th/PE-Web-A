import type { ReactNode } from "react";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";

/**
 * 로그인 전용 페이지를 묶는 route group.
 * "(authenticated)"는 URL에 나타나지 않으므로 하위 페이지는 /my, /my/edit 그대로 쓴다.
 * 토큰은 localStorage에 있어 서버에서 확인할 수 없으므로, 판단은 클라이언트 가드(AuthenticatedLayout)가 한다.
 */
export default function Layout({ children }: { children: ReactNode }) {
  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
}
