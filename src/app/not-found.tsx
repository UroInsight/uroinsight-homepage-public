import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";
import { notFound } from "@/content/notFound";

// 없는 주소로 들어오면 모든 경로에서 이 화면을 보여 준다. Next.js가 404 상태 코드와 noindex를 붙인다.
// 다른 페이지와 같은 제목 영역을 쓰고, 홈 첫 화면처럼 버튼을 제목 아래에 둔다.
export default function NotFound() {
  return (
    <main className="flex-1">
      <PageHeader title={notFound.title} description={notFound.description}>
        <ButtonLink {...notFound.homeLink} variant="inverse" className="mt-8 self-start" />
      </PageHeader>
    </main>
  );
}
