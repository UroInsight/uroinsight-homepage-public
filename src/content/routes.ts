import type { LinkItem } from "./types";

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
