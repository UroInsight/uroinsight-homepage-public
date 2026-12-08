import Solutions from "@/components/sections/Solutions";
import Technology from "@/components/sections/Technology";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.solutions);

export default function SolutionsPage() {
  return (
    <main className="flex-1">
      {/* 보이는 페이지 제목은 디자인 개편 때 추가한다. 그 전까지 문서 구조용 h1만 둔다. */}
      <h1 className="sr-only">{routes.solutions.label}</h1>
      <Solutions />
      <Technology />
    </main>
  );
}
