import PageHeader from "@/components/ui/PageHeader";
import { sectionIds } from "@/content/routes";
import { hero } from "@/content/home";

// 홈 첫 화면. 다른 페이지와 같은 제목 영역을 화면 전체 크기로 쓴다.
// 문의하기는 헤더 오른쪽 위에 늘 있으므로 여기에는 버튼을 두지 않는다.
export default function Hero() {
  return (
    <PageHeader
      id={sectionIds.hero}
      size="full"
      title={hero.title}
      description={hero.description}
      backgroundImage={hero.backgroundImage}
    />
  );
}
