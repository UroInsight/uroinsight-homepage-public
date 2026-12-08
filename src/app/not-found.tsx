import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import { notFound } from "@/content/notFound";

// 없는 주소로 들어오면 모든 경로에서 이 화면을 보여 준다. Next.js가 404 상태 코드와 noindex를 붙인다.
export default function NotFound() {
  return (
    <main className="flex-1">
      <Section>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{notFound.title}</h1>
        <p className="mt-4 text-caption">{notFound.description}</p>
        <ButtonLink {...notFound.homeLink} className="mt-10" />
      </Section>
    </main>
  );
}
