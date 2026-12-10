import FigureSplit from "@/components/ui/FigureSplit";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { imagingReadout } from "@/content/home";
import { sectionIds } from "@/content/routes";

/**
 * 홈: 의료영상 한 장에서 여러 정보를 잰다는 것을 보여 주는 섹션.
 * 왼쪽은 떠 있는 분석 영상, 오른쪽은 제목과 AI가 재는 것 목록이다.
 */
export default function ImagingReadout() {
  return (
    <Section id={sectionIds.imagingReadout}>
      <FigureSplit image={imagingReadout.image}>
        <SectionHeading {...imagingReadout.heading} />
        <ul className="mt-8 border-t border-line-strong">
          {imagingReadout.items.map((item) => (
            <li data-reveal key={item} className="border-b border-line py-4 font-bold">
              {item}
            </li>
          ))}
        </ul>
      </FigureSplit>
    </Section>
  );
}
