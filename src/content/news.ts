import { routes } from "./routes";
import type { NewsItem, NewsSort, NewsTab, PageHeaderContent } from "./types";

export const newsPage: {
  header: PageHeaderContent;
  tabs: { value: NewsTab; label: string }[];
  sortLabel: string;
  sortOptions: { value: NewsSort; label: string }[];
  emptyMessage: string;
  newTabLabel: string;
  /** 한 페이지에 보여 줄 소식 수. 이보다 많아지면 페이지 번호를 붙인다. */
  pageSize: number;
} = {
  header: { title: routes.news.label, description: "유로인사이트의 최신 소식을 만나보세요" },
  tabs: [
    { value: "all", label: "전체" },
    { value: "paper", label: "논문" },
    { value: "article", label: "기사" },
  ],
  sortLabel: "정렬",
  sortOptions: [
    { value: "latest", label: "최신순" },
    { value: "oldest", label: "오래된순" },
  ],
  emptyMessage: "소식을 준비하고 있습니다.",
  newTabLabel: "(새 탭에서 열림)",
  pageSize: 10,
};

// 소식은 여기에 한 건씩 추가한다. 순서는 상관없고, 화면에서 날짜로 정렬한다.
export const newsItems: NewsItem[] = [];
