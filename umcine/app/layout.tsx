import type { Metadata } from "next";
import { Footer } from "../src/components/layout/footer";
import { Header } from "../src/components/layout/header";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "UMCine",
  description: "영화 정보를 보고 평점과 즐겨찾기를 남길 수 있어요.",
};

// 원래 routes/__root.tsx 역할
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}