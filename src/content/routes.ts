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
  contact: { path: "/contact", label: "문의하기" },
} satisfies Record<string, PageRoute>;

// 메뉴 링크와 각 영역의 id가 같은 값을 쓰도록 여기서만 정의
export const sectionIds = {
  hero: "hero",
  about: "about",
  solutions: "solutions",
  technology: "technology",
  leadership: "leadership",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export const navItems: LinkItem[] = [
  { label: "회사소개", href: `#${sectionIds.about}` },
  { label: "솔루션", href: `#${sectionIds.solutions}` },
  { label: "기술", href: `#${sectionIds.technology}` },
  { label: "임원진", href: `#${sectionIds.leadership}` },
];

export const contactLink: LinkItem = {
  label: "문의하기",
  href: `#${sectionIds.contact}`,
};
