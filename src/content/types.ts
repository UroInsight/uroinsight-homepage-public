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
  tags: string[];
};

export type SolutionsContent = SectionContent<SolutionItem> & {
  video: {
    src: string;
    label: string;
  };
  modulesLabel: string;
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
  heading: SectionHeadingContent;
  groups: ContactGroup[];
};
