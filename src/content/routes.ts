import type { LinkItem } from "./types";

export type PageRoute = {
  path: string;
  label: string;
  // 브라우저 탭과 검색 결과에 보이는 제목. 없으면 label을 쓰고, 뒤에 회사 이름이 붙는다.
  title?: string;
  // 검색 결과와 링크 미리보기에서 제목 아래에 보이는 설명
  description: string;
};

// 사이트의 페이지 주소, 이름, 제목, 설명. 메뉴, 링크, 메타데이터, 사이트맵은 모두 이 정의를 쓴다.
export const routes = {
  home: {
    path: "/",
    label: "홈",
    title: "CT와 MRI 의료영상 AI",
    description:
      "유로인사이트는 CT와 MRI 영상에서 진단의 단서를 찾는 의료영상 AI 기업입니다. 한 번의 촬영에서 더 많은 정보를 읽어 내 더 정확하고 효율적인 진료를 지원합니다.",
  },
  about: {
    path: "/about",
    label: "회사소개",
    description:
      "유로인사이트는 의료영상의 잠재력을 진료의 가치로 바꾸고 있습니다. 이를 이끄는 임원진을 소개합니다.",
  },
  solutions: {
    path: "/solutions",
    label: "솔루션",
    title: "의료영상 AI 솔루션",
    description:
      "유로인사이트의 의료영상 AI 솔루션은 전립선 MRI 영역 분할과 병변 검출, BRCA 유전자 변이 예측을 지원합니다. 검진부터 진단, 유전자 예측까지 하나의 흐름으로 이어지는 진료에 기여합니다.",
  },
  news: {
    path: "/news",
    label: "소식",
    description: "유로인사이트의 최신 소식을 확인하세요.",
  },
  contact: {
    path: "/contact",
    label: "문의하기",
    description: "유로인사이트의 주소와 연락처를 안내합니다.",
  },
} satisfies Record<string, PageRoute>;

const toLink = (route: PageRoute): LinkItem => ({ label: route.label, href: route.path });

export const navItems: LinkItem[] = [routes.about, routes.solutions, routes.news].map(toLink);

export const contactLink: LinkItem = toLink(routes.contact);

// 각 섹션의 id. 페이지 안의 해당 위치로 바로 가는 주소(예: `/solutions#technology`)에 쓰인다.
export const sectionIds = {
  hero: "hero",
  about: "about",
  solutions: "solutions",
  technology: "technology",
  leadership: "leadership",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];
