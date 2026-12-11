import AppLink from "@/components/ui/AppLink";
import { linkStyles } from "@/components/ui/linkStyles";
import Section from "@/components/ui/Section";
import { careFlow } from "@/content/home";
import { sectionIds } from "@/content/routes";
import CareFlowSteps from "./CareFlowSteps";

// 홈: 검진에서 정밀 진단, 치료 결정으로 이어지는 진료 흐름
export default function CareFlow() {
  return (
    <Section id={sectionIds.careFlow} tone="surface" heading={careFlow.heading}>
      <CareFlowSteps steps={careFlow.steps} />
      <AppLink
        href={careFlow.link.href}
        className={linkStyles({ className: "mt-section-head inline-block" })}
      >
        {careFlow.link.label}
      </AppLink>
    </Section>
  );
}
