import type { Metadata } from "next";
import { Providers } from "../components/providers";
import { AppShell } from "../components/layout/app-shell";
import { Footer } from "../components/layout/footer";
import "../index.css";
export const metadata: Metadata = { title: { default: "UMCine", template: "%s | UMCine" }, description: "영화를 검색하고 즐겨찾기와 평점을 기록하는 UMCine" };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="ko"><body><Providers><AppShell footer={<Footer />}>{children}</AppShell></Providers></body></html>;
}
