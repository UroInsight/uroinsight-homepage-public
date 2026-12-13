import type { Metadata } from "next";
import { company, siteUrl } from "@/content/company";
import { type PageRoute, routes } from "@/content/routes";
import { shareImage } from "@/content/ui";

// 링크 미리보기 그림. 모든 페이지가 같은 그림을 쓴다.
const images = [
  { url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: shareImage.alt },
];

// 링크 미리보기 공통값. 페이지에서 openGraph를 지정하면 레이아웃 값을 통째로 덮어쓰므로 페이지에도 같이 넣는다.
const openGraphBase = {
  siteName: company.nameEn,
  locale: "ko_KR",
  type: "website",
  images,
} as const;

// 사이트 전체 기본값. 메타데이터가 없는 화면(404 등)에 쓰인다.
// 대표 주소(canonical)는 여기에 넣지 않는다. 넣으면 모든 페이지가 홈을 대표 주소로 가리키게 된다.
// X(트위터)에서도 미리보기 그림을 크게 보여 준다. 페이지에서 twitter를 따로 정하지 않으므로 모든 페이지가 이 값을 쓴다.
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: company.nameEn,
  description: routes.home.description,
  openGraph: openGraphBase,
  twitter: { card: "summary_large_image", images },
};

// 페이지의 제목, 설명, 대표 주소, 링크 미리보기를 routes 정의로 만든다.
// 브라우저 탭과 검색 결과에 보이는 제목은 홈이면 회사 이름만, 다른 페이지면 "메뉴 이름 | 회사 이름"이다.
// 홈은 레이아웃과 같은 단계라 title.template이 적용되지 않으므로, 회사 이름은 여기서 직접 붙인다.
export function pageMetadata(route: PageRoute): Metadata {
  const title =
    route.path === routes.home.path ? company.nameEn : `${route.label} | ${company.nameEn}`;

  return {
    title,
    description: route.description,
    alternates: { canonical: route.path },
    openGraph: { ...openGraphBase, title, description: route.description, url: route.path },
  };
}
