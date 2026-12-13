export type LinkItem = {
  label: string;
  href: string;
};

export type SectionHeadingContent = {
  title: string;
  description?: string;
};

export type Company = {
  name: string;
  nameEn: string;
  /** 기호만 있는 로고 */
  logo: string;
  /** 기호와 회사 이름 글씨가 함께 있는 로고 */
  logoFull: string;
  ceo: string;
  businessNumber: string;
  address: string;
  addressEn: string;
  email: string;
  copyrightYear: number;
};

export type HeroContent = {
  title: string;
  description: string;
  cta: LinkItem;
  backgroundImage: string;
  /** 홈 첫 화면 인트로에서 로고 아래에 나오는 슬로건 */
  introSlogan: string;
};

export type FeatureItem = {
  title: string;
  description: string;
};

export type SolutionItem = {
  id: string;
  code: string;
  name: string;
  description: string;
};

export type VideoContent = {
  heading: SectionHeadingContent;
  src: string;
  /** 화면 읽기 프로그램이 읽는 영상 이름 */
  label: string;
};

/** 홈의 세 가지 문제 하나: 진료 현장에서 겪는 불편과 유로인사이트가 푸는 방법 */
export type ProblemItem = {
  problem: string;
  approach: string;
};

/** 홈의 세 가지 문제 섹션. 건강검진, 정밀 진단, 추가 검사 선별 순서대로 왼쪽에 문제, 오른쪽에 해결 방법을 나란히 둔다. */
export type OriginContent = SectionContent<ProblemItem> & {
  /** 두 칸의 이름 */
  labels: { problem: string; approach: string };
  link: LinkItem;
};

/** 크기를 미리 아는 이미지(글자 옆에 띄우는 분석 영상 등) */
export type ImageContent = {
  src: string;
  /** 원본 픽셀 크기. 불러오기 전에 자리를 잡는 데 쓴다. */
  width: number;
  height: number;
  /** 화면 읽기 프로그램이 읽는 영상 설명 */
  alt: string;
};

/** 홈의 의료영상 섹션 */
export type ImagingReadoutContent = {
  heading: SectionHeadingContent;
  /** AI가 재는 것 목록 */
  items: string[];
  image: ImageContent;
};

/** 솔루션의 핵심 기술 */
export type TechnologyContent = SectionContent<FeatureItem> & {
  image: ImageContent;
};

/** 홈의 종합 리포트 섹션 */
export type ReportContent = {
  heading: SectionHeadingContent;
  sheet: {
    title: string;
    badge: string;
    /** position은 눈금 위 표시 위치(0~100). 구성을 보여 주는 그림이라 실제 수치가 아니다. */
    items: { label: string; position: number }[];
    note: string;
  };
};

export type CvSection = {
  title: string;
  items: string[];
};

export type LeaderItem = {
  name: string;
  role: string;
  affiliation: string;
  career: string[];
  image: string;
  /** '약력 보기' 모달 내용. 카드(affiliation, career)와 겹치는 내용은 넣지 않는다. */
  cv: CvSection[];
};

export type SectionContent<T> = {
  heading: SectionHeadingContent;
  items: T[];
};

export type PageHeaderContent = {
  title: string;
  description?: string;
};

export type NewsCategory = "paper" | "article";

export type NewsItem = {
  category: NewsCategory;
  title: string;
  /** 목록에 보이는 요약. 원문을 길게 옮기지 말고 2~3문장으로 쓴다. */
  summary: string;
  /** YYYY-MM-DD. 정렬 기준이다. */
  date: string;
  url: string;
  /** public 아래 이미지 경로. 없으면 기본 이미지를 보여 준다. */
  thumbnail?: string;
};

export type NewsTab = "all" | NewsCategory;

export type NewsSort = "latest" | "oldest";

export type ContactContent = {
  header: PageHeaderContent;
  /** 메일과 주소 앞에 붙는 이름 */
  labels: {
    email: string;
    address: string;
  };
};
