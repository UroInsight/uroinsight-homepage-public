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
  eyebrow: string;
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

/** 회사소개의 문제: 지금 진료에서 겪는 불편과 유로인사이트의 방법 */
export type ProblemItem = {
  title: string;
  problem: string;
  approach: string;
};

/** 홈의 CT 단면 섹션 */
export type CtReadoutContent = {
  heading: SectionHeadingContent;
  /** AI가 재는 것 목록 */
  items: string[];
  /** 도식 위 이름표. 도식의 그림 위치는 CtReadout.tsx에 있다. */
  labels: {
    visceralFat: string;
    aorticCalcification: string;
    muscle: string;
    boneDensity: string;
    prostate: string;
    pelvisSlice: string;
  };
  /** 도식 아래 작은 안내 */
  caption: string;
  /** 화면 읽기 프로그램이 읽는 도식 설명 */
  figureLabel: string;
};

/** 홈의 진료 흐름 섹션 */
export type CareFlowContent = {
  heading: SectionHeadingContent;
  steps: {
    stage: string;
    title: string;
    description: string;
  }[];
  link: LinkItem;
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

export type ContactGroup = {
  title: string;
  items: {
    label?: string;
    value: string;
  }[];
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
  groups: ContactGroup[];
};
