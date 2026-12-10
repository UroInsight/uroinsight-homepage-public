import { leaders } from "./leaders";
import { routes } from "./routes";
import type { LeaderItem, PageHeaderContent, SectionContent } from "./types";

// 회사소개: 맨 위 제목 영역
export const aboutPage: { header: PageHeaderContent } = {
  header: {
    title: routes.about.label,
    description: "세브란스병원 교수진이 이끄는 의료영상 AI 회사입니다.",
  },
};

// 회사소개: 임원진
export const leadership: SectionContent<LeaderItem> = {
  heading: {
    title: "임원진",
  },
  items: Object.values(leaders),
};
