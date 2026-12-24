import { routes } from "./routes";
import type { NewsItem, NewsPageContent } from "./types";

const categoryLabels: NewsPageContent["categoryLabels"] = {
  research: "연구 성과",
  company: "기업 소식",
};

// 소식 페이지: 맨 위 제목 영역, 탭과 정렬, 빈 목록 안내
export const newsPage: NewsPageContent = {
  header: { title: routes.news.label, description: "유로인사이트의 최신 소식을 만나보세요." },
  categoryLabels,
  tabs: [
    { value: "all", label: "전체" },
    { value: "research", label: categoryLabels.research },
    { value: "company", label: categoryLabels.company },
  ],
  sortLabel: "정렬",
  sortOptions: [
    { value: "latest", label: "최신순" },
    { value: "oldest", label: "오래된순" },
  ],
  emptyMessage: "소식을 준비하고 있습니다.",
  linkLabel: "기사 원문",
  newTabLabel: "(새 탭에서 열림)",
  pageSize: 10,
};

// 소식은 여기에 한 건씩 추가한다. 순서는 상관없고, 화면에서 날짜로 정렬한다.
export const newsItems: NewsItem[] = [];
