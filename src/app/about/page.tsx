import About from "@/components/sections/About";
import Leadership from "@/components/sections/Leadership";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.about);

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* 보이는 페이지 제목은 디자인 개편 때 추가한다. 그 전까지 문서 구조용 h1만 둔다. */}
      <h1 className="sr-only">{routes.about.label}</h1>
      <About />
      <Leadership />
    </main>
  );
}
