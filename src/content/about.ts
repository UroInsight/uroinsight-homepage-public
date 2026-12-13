import { leaders } from "./leaders";
import { routes } from "./routes";
import type { LeaderItem, PageHeaderContent } from "./types";

// 임원진 페이지: 맨 위 제목 영역. 제목은 메뉴 이름과 같다.
export const aboutPage: { header: PageHeaderContent } = {
  header: {
    title: routes.about.label,
    description: "세브란스병원 교수진이 이끄는 의료영상 AI 회사입니다.",
  },
};

// 임원진 페이지: 임원 소개 카드. 페이지 제목이 "임원진"이므로 카드 위에 따로 제목을 두지 않는다.
export const leadership: { items: LeaderItem[] } = {
  items: Object.values(leaders),
};
