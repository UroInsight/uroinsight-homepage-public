import type { Metadata, Viewport } from "next";
// Pretendard를 글자 범위별로 쪼갠 92개 파일. 브라우저는 화면에 나온 글자가 든 파일만 받는다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import RevealText from "@/components/layout/RevealText";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { uiText } from "@/content/ui";
import { siteMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

// 휴대폰 브라우저 주소창 색. 화면 맨 위에 늘 붙어 있는 흰 헤더와 맞춘다.
// meta 태그에는 CSS 변수를 쓸 수 없어 globals.css의 --color-white와 같은 값을 적는다.
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/** "본문 바로가기"가 가리키는 본문 영역 */
const MAIN_ID = "main-content";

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
        {/* 키보드로 들어온 사람이 메뉴를 건너뛰고 본문으로 갈 수 있게, Tab을 처음 누르면 왼쪽 위에 나타난다. */}
        <a
          href={`#${MAIN_ID}`}
          className={buttonStyles({
            size: "sm",
            className: "fixed top-3 left-3 z-60 -translate-y-[calc(100%+1rem)] focus:translate-y-0",
          })}
        >
          {uiText.skipToContent}
        </a>
        <Header />
        {/* 모든 페이지의 본문. 내용이 짧아도 푸터가 화면 바닥에 붙도록 남은 높이를 채운다. */}
        <main id={MAIN_ID} className="flex-1">
          {children}
        </main>
        <Footer />
        <RevealText />
      </body>
    </html>
  );
}
