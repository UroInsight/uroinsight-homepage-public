import AppLink from "@/components/ui/AppLink";
import { linkStyles } from "@/components/ui/linkStyles";
import Section from "@/components/ui/Section";
import { origin } from "@/content/home";
import { sectionIds } from "@/content/routes";
import OriginSteps from "./OriginSteps";

/**
 * 홈: 유로인사이트를 시작하게 된 진료 현장의 세 가지 문제와 그 해결 방법.
 * 건강검진에서 정밀 진단, 추가 검사 선별로 이어지는 순서대로 한 줄씩 불이 들어온다(OriginSteps).
 */
export default function Origin() {
  return (
    <Section id={sectionIds.origin} tone="surface" heading={origin.heading}>
      <OriginSteps items={origin.items} labels={origin.labels} />
      <AppLink
        href={origin.link.href}
        className={linkStyles({ className: "mt-section-head inline-block" })}
      >
        {origin.link.label}
      </AppLink>
    </Section>
  );
}
