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
};

// 소식은 여기에 한 건씩 추가한다. 화면에서 날짜로 정렬하고, 날짜가 같으면 여기 적은 순서를 따른다.
// 사진은 public/images/news에 가로 960, 세로 600 크기로 넣는다.
export const newsItems: NewsItem[] = [
  {
    category: "research",
    title: "MRI 기반 BRCA 변이 예측 기술 특허 출원",
    body: [
      "유로인사이트가 전립선암 환자의 BRCA 유전자 변이 예측 모델을 활용한 기술을 국내 특허로 출원했습니다. 예측 모델을 이용해 DNA 복구 기능의 결함(상동재조합 복구 결함)과 관련된 정보를 제공하는 기술입니다.",
      "BRCA 변이 여부는 전립선암 표적치료제 선택에 중요한 기준이지만, 유전자 검사에는 비용과 시간이 듭니다. 유로인사이트는 검사가 필요한 환자를 선별하는 데 활용할 수 있도록 기술을 개발하고 있습니다.",
    ],
    date: "2026-10-22",
    thumbnail: "/images/news/brca-application.webp",
  },
  {
    category: "research",
    title: "전립선 영상 AI 핵심 기술, 국내 특허 3건 등록",
    body: [
      "유로인사이트 임원진이 개발한 전립선 영상 분석 기술 3건이 국내 특허로 등록됐습니다.",
      "등록된 기술은 전립선 세부 구조 분할 및 자가 보정, AI 분할의 불확실성을 반영한 전립선 부피·PSA 밀도 산출, 영상과 바이오마커를 결합한 임상적으로 유의한 전립선암 판별입니다. 모두 유로인사이트가 개발 중인 전립선 영상 분석 솔루션의 기반 기술입니다.",
    ],
    date: "2026-09-30",
    thumbnail: "/images/news/patent-certificates.webp",
  },
  {
    category: "research",
    title: "전립선 영상 분석 기술 3건, 미국 특허 출원",
    body: [
      "유로인사이트 임원진이 개발한 전립선 영상 분석 기술 3건을 미국에 특허 출원했습니다. 전립선 세부 구조 분할, 전립선 부피와 PSA 밀도를 이용한 암 위험 평가, 영상과 바이오마커를 결합한 전립선암 판별 기술입니다.",
      "이번 출원으로 핵심 기술의 해외 권리 확보에 나서며 글로벌 시장 진출의 발판을 마련했습니다.",
    ],
    date: "2026-03-25",
    thumbnail: "/images/news/us-application.webp",
  },
];
