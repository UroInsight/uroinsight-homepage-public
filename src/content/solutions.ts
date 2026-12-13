import { routes } from "./routes";
import type {
  PageHeaderContent,
  SectionContent,
  SolutionItem,
  TechnologyContent,
  VideoContent,
} from "./types";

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
        "추가 촬영 없이 이미 찍은 복부 CT에서 전립선 부피를 재고 PSA 밀도를 계산합니다. 석회화와 전립선이 방광 쪽으로 튀어나온 정도도 함께 봅니다.",
    },
    {
      id: "m2",
      code: "M2",
      name: "전립선 MRI 판독 보조",
      description:
        "전립선을 구역별로 나누고, 치료가 필요한 전립선암이 의심되는 부위를 표시합니다. 의심 부위의 부피를 재고 3차원으로 보여 줍니다.",
    },
    {
      id: "m3",
      code: "M3",
      name: "BRCA 유전자 변이 예측",
      description:
        "전립선 MRI 영상만으로 BRCA 유전자 변이 가능성을 예측해, 유전자 검사를 먼저 받을 환자를 고르도록 돕습니다.",
    },
    {
      id: "m4",
      code: "M4",
      name: "몸 상태 종합 측정",
      description: "한 번의 CT에서 근육량, 골밀도, 대동맥 석회화, 내장지방을 함께 잽니다.",
    },
  ],
};

// 솔루션: 구동 영상
export const demoVideo: VideoContent = {
  heading: {
    title: "구동 영상",
  },
  src: "/videos/provision.mp4",
  label: "UroInsight 구동 영상",
};

// 솔루션: 핵심 기술. 왼쪽에 CT 분할 결과 화면을 띄우고 오른쪽에 기술을 적는다.
export const technology: TechnologyContent = {
  heading: {
    title: "핵심 기술",
    description: "영상에서 장기를 찾아 크기를 재고, 눈에 보이지 않는 특징까지 숫자로 바꿉니다.",
  },
  items: [
    {
      title: "자동 분할과 측정",
      description: "CT와 MRI에서 전립선과 주변 구조를 자동으로 나누고 3D 부피를 잽니다.",
    },
    {
      title: "라디오믹스 분석",
      description: "영상에서 1,400여 개의 정량 특징을 뽑아 병변과 유전자 변이 예측에 씁니다.",
    },
    {
      title: "근거를 보여 주는 AI",
      description: "AI가 어떤 영상 특징을 보고 판단했는지 함께 보여 줍니다.",
    },
    {
      title: "통합 리포트",
      description:
        "여러 모듈의 결과를 리포트 한 장에 모읍니다. 여러 명을 한 번에 만들 수 있습니다.",
    },
  ],
  image: {
    src: "/images/prostate-ct.jpg",
    width: 1029,
    height: 787,
    alt: "복부 CT의 가로, 앞뒤, 옆 방향 단면과 골반 3D 영상. 전립선이 빨간색으로 표시되어 있습니다.",
  },
};
