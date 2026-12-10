import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";
import { sectionIds } from "@/content/routes";
import { hero } from "@/content/home";

// 홈 첫 화면. 다른 페이지와 같은 제목 영역을 화면 전체 크기로 쓴다.
export default function Hero() {
  return (
    <PageHeader
      id={sectionIds.hero}
      size="full"
      eyebrow={hero.eyebrow}
      title={hero.title}
      description={hero.description}
      backgroundImage={hero.backgroundImage}
    >
      <ButtonLink {...hero.cta} variant="inverse" className="mt-10 self-start" />
    </PageHeader>
  );
}
