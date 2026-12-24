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
    category: "company",
    title: "유로인사이트, 중소벤처기업부 TIPS 선정",
    body: [
      "유로인사이트가 '비침습·저비용 전립선 검사를 위한 CT·MRI 기반 AI 소프트웨어 의료기기(SaMD) 개발' 과제로 중소벤처기업부 TIPS(팁스)에 선정됐습니다.",
      "TIPS는 민간 투자사가 먼저 투자한 기술 스타트업을 정부가 다시 평가해 연구개발을 지원하는 사업입니다. 민간 투자에 이어 정부 평가를 통과하며 기술력과 사업성, 성장 가능성을 인정받았습니다.",
    ],
    date: "2026-09-28",
    thumbnail: "/images/news/tips.webp",
  },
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
    category: "company",
    title: "서울바이오허브 '바이오-AI-의료데이터 융복합 지원사업' 선정",
    body: [
      "유로인사이트가 서울바이오허브의 '2026년 서울 바이오-AI-의료데이터 융복합 지원사업'에 선정됐습니다. 바이오·의료 기업의 AI 기술 도입과 의료데이터 활용을 지원해 연구개발 성과의 사업화를 돕는 사업입니다.",
      "유로인사이트는 이 사업으로 전립선 영상 분석 솔루션을 한층 더 고도화했습니다.",
    ],
    date: "2026-06-01",
    thumbnail: "/images/news/seoul-biohub.webp",
  },
  {
    category: "company",
    title: "전립선 AI 플랫폼 연구, 보건의료 R&D 'Early Boost' 사업 선정",
    body: [
      "유로인사이트 임원진의 전립선 AI 연구가 한국보건산업진흥원 '보건의료 R&D 핵심기술 Early Boost 사업'에 선정됐습니다. 우수한 보건의료 연구 성과가 제품과 서비스로 이어지도록 초기 사업화를 지원하는 사업입니다.",
      "CT 기반 전립선 크기 측정, MRI 기반 암 의심 부위 탐지, 유전자 특성 예측을 하나의 플랫폼으로 통합하는 기술로 사업화 가능성을 인정받았습니다.",
    ],
    date: "2026-04-01",
    thumbnail: "/images/news/early-boost.webp",
  },
  {
    category: "company",
    title: "윤민창의투자재단 '굿스타터' 19기 선정, 투자 유치",
    body: [
      "유로인사이트가 윤민창의투자재단의 초기 스타트업 투자 프로그램 '굿스타터' 19기에 선정돼 투자를 유치했습니다. 이번 투자는 연구 단계의 기술을 사업으로 키우는 발판이 됐습니다.",
    ],
    date: "2026-04-30",
    thumbnail: "/images/news/good-starter.webp",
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
