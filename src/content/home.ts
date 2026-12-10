import { contactLink, routes } from "./routes";
import type {
  CareFlowContent,
  CtReadoutContent,
  HeroContent,
  ProblemItem,
  ReportContent,
  SectionContent,
} from "./types";

// 홈: 맨 위 첫 화면
export const hero: HeroContent = {
  eyebrow: "UroInsight",
  title: "From Image\nto Insight.",
  description: "의료 영상의 잠재력을 가치로 전환하여\n더 정확하고 효율적인 진료 환경을 만듭니다.",
  cta: contactLink,
  backgroundImage: "/images/hero-bg.jpg",
  introSlogan: "From Image to Insight",
};

// 홈: 유로인사이트를 시작하게 된 세 가지 문제. 첫 화면 바로 아래에 나온다.
export const origin: SectionContent<ProblemItem> = {
  heading: {
    title: "진료 현장의 세 가지 문제에서 유로인사이트가 시작되었습니다",
    description:
      "유로인사이트는 의료영상을 AI로 분석하여 전립선 질환 진료를 효율적으로 지원합니다.",
  },
  items: [
    {
      title: "전립선 크기 측정",
      problem:
        "경직장 초음파는 환자가 불편하고 비용이 듭니다. 이미 찍은 복부 CT에 전립선이 담겨 있지만 쓰이지 않습니다.",
      approach: "CT에서 자동으로 잽니다.",
    },
    {
      title: "전립선 MRI 판독",
      problem:
        "병원과 판독자에 따라 결과가 다르고, 전립선 MRI를 읽는 영상의학 전문의는 부족합니다.",
      approach: "의심 부위를 표시해 판독을 돕습니다.",
    },
    {
      title: "유전자 검사",
      problem: "전이성 전립선암의 치료제를 고르려면 고비용의 유전자 검사가 필요합니다.",
      approach: "MRI로 검사가 필요한 환자를 먼저 고릅니다.",
    },
  ],
};

// 홈: CT 단면 도식 섹션
export const ctReadout: CtReadoutContent = {
  heading: {
    title: "검진 CT 한 장에 판독지에 적히지 않는 정보가 남아 있습니다",
    description:
      "복부 CT는 보통 찍은 목적에 맞는 부분만 판독합니다. 같은 영상에 담긴 전립선, 근육과 뼈, 혈관 정보를 AI로 자동으로 잽니다.",
  },
  items: ["전립선 크기와 PSA 밀도", "근육량, 골밀도, 대동맥 석회화, 내장지방"],
  labels: {
    visceralFat: "내장지방",
    aorticCalcification: "대동맥 석회화",
    muscle: "근육량",
    boneDensity: "골밀도",
    prostate: "전립선",
    pelvisSlice: "골반 단면",
  },
  caption: "이해를 돕는 도식이며, 실제 영상이 아닙니다.",
  figureLabel:
    "복부 CT 단면 도식. 내장지방, 대동맥 석회화, 근육량, 골밀도에 이름표가 붙어 있고, 옆의 작은 골반 단면에 전립선이 표시되어 있습니다.",
};

// 홈: 진료 흐름 섹션. 단계는 위에서부터 차례로 강조된다.
export const careFlow: CareFlowContent = {
  heading: {
    title: "CT에서 시작해 MRI로 이어집니다",
    description:
      "검진에서 찾은 신호가 정밀 진단으로, 진단에서 얻은 정보가 치료 결정으로 이어집니다.",
  },
  steps: [
    {
      stage: "건강검진",
      title: "몸 상태를 넓게 봅니다",
      description: "추가 촬영 없이 이미 찍은 CT에서 측정합니다.",
    },
    {
      stage: "정밀 진단",
      title: "의심 부위를 자세히 봅니다",
      description: "전립선 MRI에서 암이 의심되는 부위를 찾아 판독을 돕습니다.",
    },
    {
      stage: "치료 결정",
      title: "유전자 검사 대상을 고릅니다",
      description: "같은 MRI에서 BRCA 유전자 변이 가능성을 예측합니다.",
    },
  ],
  link: { label: "모듈 자세히 보기", href: routes.solutions.path },
};

// 홈: 종합 리포트 섹션
export const report: ReportContent = {
  heading: {
    title: "CT와 MRI 결과를 종합 리포트 한 장으로",
    description:
      "여러 분석 결과를 모아 건강 상태를 한눈에 보는 리포트로 만듭니다. 한 명씩 만들 수도 있고, 여러 명을 한 번에 만들 수도 있습니다.",
  },
  sheet: {
    title: "종합 리포트",
    badge: "예시 구성",
    items: [
      { label: "전립선 크기와 PSA 밀도", position: 38 },
      { label: "전립선 MRI 소견", position: 66 },
      { label: "근육량", position: 62 },
      { label: "골밀도", position: 44 },
      { label: "대동맥 석회화", position: 20 },
      { label: "내장지방", position: 55 },
    ],
    note: "구성을 보여 주는 그림이며, 실제 화면과 수치가 아닙니다.",
  },
};
