import type { LinkItem } from "./types";

type PageRoute = {
  path: string;
  label: string;
};

// 사이트의 페이지 주소와 이름. 메뉴와 링크는 모두 이 정의를 쓴다.
export const routes = {
  home: { path: "/", label: "홈" },
  about: { path: "/about", label: "회사소개" },
  solutions: { path: "/solutions", label: "솔루션" },
  news: { path: "/news", label: "소식" },
  contact: { path: "/contact", label: "문의하기" },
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
