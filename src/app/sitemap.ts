import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/company";
import { routes } from "@/content/routes";

// routes에 있는 모든 페이지를 넣는다. 페이지를 추가하면 사이트맵에도 자동으로 들어간다.
// 수정일(lastModified)은 넣지 않는다. 빌드할 때마다 바뀌는 날짜는 검색엔진이 믿지 않는다.
// 홈은 페이지의 대표 주소(canonical)와 같게 끝에 /를 붙이지 않는다.
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).map((route) => ({
    url: route.path === "/" ? siteUrl : `${siteUrl}${route.path}`,
  }));
}
