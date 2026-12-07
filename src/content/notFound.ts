import { routes } from "./routes";
import type { LinkItem } from "./types";

export const notFound: { title: string; description: string; homeLink: LinkItem } = {
  title: "페이지를 찾을 수 없습니다",
  description: "주소가 바뀌었거나 없는 페이지입니다.",
  homeLink: { label: "홈으로", href: routes.home.path },
};
