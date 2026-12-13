import { routes } from "./routes";
import type { PageHeaderContent, SectionContent, SolutionItem, TechnologyContent } from "./types";

// 솔루션: 맨 위 제목 영역
export const solutionsPage: { header: PageHeaderContent } = {
  header: {
    title: routes.solutions.label,
    description: "진단을 더 빠르고 정확하게 돕는 의료영상 AI 모듈을 개발합니다.",
  },
};

// 솔루션: 모듈. 모듈 번호는 이 페이지에서만 보여 준다.
export const solutions: SectionContent<SolutionItem> = {
  heading: {
    title: "모듈",
  },
  items: [
    {
      id: "m1",
      code: "M1",
      name: "전립선 크기 측정",
      description:
        "기존 복부 CT에서 전립선 부피를 측정하고 PSA 밀도를 계산합니다.\n석회화 및 IPP 수치도 제공합니다.",
    },
    {
      id: "m2",
      code: "M2",
      name: "전립선 MRI 판독 보조",
      description:
        "전립선을 구역별로 나누고, 치료가 필요한 전립선암 의심 부위를 표시합니다.\n이 부피를 측정해 3차원으로 보여 줍니다.",
    },
    {
      id: "m3",
      code: "M3",
      name: "BRCA 유전자 변이 예측",
      description:
        "전립선 MRI 영상만으로 BRCA 유전자 변이 가능성을 예측하여,\n유전자 검사를 받을 환자를 선별합니다.",
    },
    {
      id: "m4",
      code: "M4",
      name: "몸 상태 종합 측정",
      description: "한 번의 CT로 근육량, 골밀도, 대동맥 석회화, 내장지방 등을 분석합니다.",
    },
  ],
};

// 솔루션: 핵심 기술 세 가지와 구동 영상. 왼쪽에 영상을 두고 오른쪽에 기술을 적는다.
export const technology: TechnologyContent = {
  heading: {
    title: "핵심 기술",
    description: "영상에서 장기를 찾아 크기를 재고, 눈에 보이지 않는 특징까지 숫자로 바꿉니다.",
  },
  items: [
    {
      title: "자동 분할과 측정",
      description: "CT와 MRI에서 전립선과 주변 구조를\n자동으로 나누고 3D 부피를 잽니다.",
    },
    {
      title: "라디오믹스 분석",
      description: "영상에서 1,400여 개의 정량 특징을 뽑아\n병변과 유전자 변이 예측에 씁니다.",
    },
    {
      title: "근거를 보여 주는 AI",
      description: "AI가 어떤 영상 특징을 보고 판단했는지 함께 보여 줍니다.",
    },
  ],
  video: {
    src: "/videos/provision.mp4",
    // 6초 장면: 전립선 구역 분할 결과가 영상과 3차원 그림에 칠해진 때
    poster: "/images/provision-poster.jpg",
    label: "UroInsight 구동 영상",
  },
};
