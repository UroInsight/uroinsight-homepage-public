import type { LinkItem } from "./types";

export type PageRoute = {
  path: string;
  label: string;
  // 검색 결과와 링크 미리보기에서 제목 아래에 보이는 설명
  description: string;
};

// 사이트의 페이지 주소, 이름, 제목, 설명. 메뉴, 링크, 메타데이터, 사이트맵은 모두 이 정의를 쓴다.
export const routes = {
  home: {
    path: "/",
    label: "홈",
    description:
      "세브란스병원 교수진이 이끄는 의료영상 AI 회사 유로인사이트입니다. 이미 찍은 CT와 MRI를 AI로 분석해 전립선 질환 진단을 돕고, 전립선, 근육, 뼈, 혈관 정보를 종합 리포트로 정리합니다.",
  },
  about: {
    path: "/about",
    label: "회사소개",
    description:
      "세브란스병원 교수진이 이끄는 의료영상 AI 회사 유로인사이트의 임원진을 소개합니다.",
  },
  solutions: {
    path: "/solutions",
    label: "솔루션",
    description:
      "유로인사이트의 의료영상 AI 모듈을 소개합니다. CT로 전립선 크기와 몸 상태를 재고, 전립선 MRI 판독을 돕고, BRCA 유전자 변이 가능성을 예측합니다.",
  },
  news: {
    path: "/news",
    label: "소식",
    description: "유로인사이트의 최신 소식을 확인하세요.",
  },
  contact: {
    path: "/contact",
    label: "문의하기",
    description: "유로인사이트의 메일 주소와 회사 주소를 안내합니다.",
  },
} satisfies Record<string, PageRoute>;

const toLink = (route: PageRoute): LinkItem => ({ label: route.label, href: route.path });

export const navItems: LinkItem[] = [routes.about, routes.solutions, routes.news].map(toLink);

export const contactLink: LinkItem = toLink(routes.contact);

// 각 섹션의 id. 페이지 안의 해당 위치로 바로 가는 주소(예: `/solutions#technology`)에 쓰인다.
export const sectionIds = {
  hero: "hero",
  origin: "origin",
  solutions: "solutions",
  technology: "technology",
  leadership: "leadership",
  contact: "contact",
  imagingReadout: "imaging-readout",
  careFlow: "care-flow",
  report: "report",
  demoVideo: "demo-video",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];
