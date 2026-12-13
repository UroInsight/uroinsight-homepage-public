import { routes } from "./routes";
import type { NotFoundPageContent } from "./types";

// 없는 주소로 들어왔을 때 보여 주는 화면
export const notFoundPage: NotFoundPageContent = {
  title: "페이지를 찾을 수 없습니다",
  description: "주소가 바뀌었거나 없는 페이지입니다.",
  homeLink: { label: "홈으로", href: routes.home.path },
};
