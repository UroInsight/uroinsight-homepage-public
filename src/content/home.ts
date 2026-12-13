import { contactLink, routes } from "./routes";
import type { HeroContent, ImagingReadoutContent, OriginContent } from "./types";

// 홈: 맨 위 첫 화면
export const hero: HeroContent = {
  title: "From Image\nTo Insight",
  description: "의료 영상의 잠재력을 가치로 전환하여\n더 정확하고 효율적인 진료 환경을 만듭니다.",
  cta: contactLink,
  backgroundImage: { src: "/images/hero-bg.jpg", portrait: "/images/hero-bg-portrait.jpg" },
  introSlogan: "From Image to Insight",
};

// 홈: 유로인사이트를 시작하게 된 세 가지 문제. 첫 화면 바로 아래에 나온다.
// 건강검진에서 정밀 진단, 추가 검사 선별로 이어지는 진료 단계 순서대로 적는다.
// 왼쪽에 문제, 오른쪽에 유로인사이트가 푸는 방법을 한 줄씩 나란히 둔다.
export const origin: OriginContent = {
  heading: {
    title: "유로인사이트는 진료 현장의 세 가지 문제에서 시작되었습니다",
    description:
      "CT와 MRI를 AI로 분석해, 건강검진부터 유전자 검사 대상 선별까지의 전립선 질환 진단을 돕습니다.",
  },
  labels: { problem: "문제", approach: "유로인사이트 Solution" },
  items: [
    {
      problem: "경직장 초음파는 환자가 불편하고\n검사하는 사람의 숙련도에 따라 결과가 다릅니다.",
      approach: "재검사 없이 이전에 찍은 CT로\n전립선 크기와 PSA 밀도를 자동 측정합니다.",
    },
    {
      problem:
        "전립선 MRI를 읽는 영상 전문의는 부족합니다.\n시간이 오래 걸리고 판독하는 의사에 따라\n결과가 다릅니다.",
      approach:
        "AI가 전립선을 구역별로 나누고 병변 의심 부위를\n표시하여 동일한 기준으로 판독할 수 있도록 돕습니다.",
    },
    {
      problem:
        "전이성 전립선암의 치료제를 고르려면\n유전자 검사가 필요합니다. 하지만,\n비용이 크고 시간이 걸려 선뜻 하기 어렵습니다.",
      approach:
        "전립선 MRI로 BRCA 유전자 변이 가능성을 예측해,\n유전자 검사가 필요한 환자를 선별합니다.",
    },
  ],
  link: { label: "모듈 자세히 보기", href: routes.solutions.path },
};

// 홈: 의료영상 섹션. 영상 한 장에서 AI가 여러 가지를 재고, 그 결과를 종합 리포트 한 장으로 모은다는 흐름을 보여 준다.
export const imagingReadout: ImagingReadoutContent = {
  heading: {
    title: "의료영상에는 더 많은 정보가 들어있습니다.",
    description:
      "유로인사이트는 영상 속 단서를 놓치지 않습니다. 이를 꼼꼼히 분석하여 환자의 **종합 건강 리포트**를 제공합니다.",
  },
  mri: {
    src: "/images/prostate-mri-lesion.jpg",
    width: 1396,
    height: 1316,
    alt: "전립선 MRI 가로 단면. 전립선 윤곽과 병변이 색으로 표시되어 있습니다.",
  },
  ct: {
    axial: {
      src: "/images/prostate-ct-axial.jpg",
      width: 414,
      height: 308,
      alt: "골반 CT 가로 단면. 전립선이 빨간색으로 표시되어 있습니다.",
    },
    sagittal: {
      src: "/images/prostate-ct-sagittal.jpg",
      width: 266,
      height: 368,
      alt: "복부 CT 옆 방향 단면. 전립선이 빨간색으로 표시되어 있습니다.",
    },
    coronal: {
      src: "/images/prostate-ct-coronal.jpg",
      width: 296,
      height: 418,
      alt: "복부 CT 앞뒤 방향 단면. 전립선이 빨간색으로 표시되어 있습니다.",
    },
    render: {
      src: "/images/prostate-ct-render.jpg",
      width: 380,
      height: 250,
      alt: "골반 CT 3D 영상. 전립선이 빨간색으로 표시되어 있습니다.",
    },
  },
  report: {
    label:
      "종합 리포트 예시 그림. 핵심 지표 세 가지가 게이지와 정상, 관심, 주의 색으로 정리되어 있습니다. 실제 화면과 수치가 아닙니다.",
  },
};
