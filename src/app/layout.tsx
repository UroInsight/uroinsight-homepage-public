import type { Metadata } from "next";
// Pretendard를 글자 범위별로 쪼갠 92개 파일. 브라우저는 화면에 나온 글자가 든 파일만 받는다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import RevealText from "@/components/layout/RevealText";
import { siteMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      // 페이지 이동 때는 부드러운 스크롤을 끄고 바로 맨 위로 간다. 같은 페이지 안 이동(#)만 부드럽게 움직인다.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
        <RevealText />
      </body>
    </html>
  );
}
