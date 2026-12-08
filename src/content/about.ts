import { leaders } from "./leaders";
import { routes } from "./routes";
import type { FeatureItem, LeaderItem, PageHeaderContent, SectionContent } from "./types";

// 페이지 맨 위 제목 영역
export const aboutPage: { header: PageHeaderContent } = {
  header: {
    title: routes.about.label,
    description: "유로인사이트는 의료영상의 잠재력을 진료의 가치로 바꾸고 있습니다.",
  },
};

export const about: SectionContent<FeatureItem> = {
  heading: {
    title: "한 번의 촬영으로\n더 많은 것을 봅니다",
    description:
      "(주)유로인사이트는 CT와 MRI를 인공지능으로 재분석하는 기술을 만듭니다.\n전립선 질환 진료의 문제를 해결하고자 합니다.",
  },
  items: [
    {
      title: "전립선 용적 측정",
      description:
        "경직장 초음파 검사는 불편하고 비용 부담이 큽니다. 복부 CT에 담긴 전립선 정보는 활용되지 않고 있습니다.",
    },
    {
      title: "전립선 MRI 판독",
      description: "병원과 판독자에 따라 결과가 다르고, 영상의학 전문의는 부족합니다.",
    },
    {
      title: "유전자 검사",
      description:
        "전이성 전립선암 치료제 선택에 필요한 유전자 검사는 비용과 시간이 많이 들어, 실제 검사로 이어지는 경우가 적습니다.",
    },
  ],
};

export const leadership: SectionContent<LeaderItem> = {
  heading: {
    title: "임원진",
  },
  items: Object.values(leaders),
};
