export type LinkItem = {
  label: string;
  href: string;
};

export type SectionHeadingContent = {
  title: string;
  /** 제목 아래 설명. \n은 그 자리에서 줄을 바꾸고, **로 감싼 부분은 강조한다. */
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

/**
 * 맨 위 제목 영역에 까는 이미지. 원본은 16:9이고, 세로로 긴 화면(휴대폰, 세워 든 태블릿)에는
 * 원본에서 보이는 부분만 3:4로 잘라 둔 portrait를 보내 쓸데없이 큰 이미지를 받지 않게 한다.
 * portrait는 원본 높이 그대로, 가로 70% 기준점(PageHeader의 object-position)이 같은 자리에 오도록 자른다.
 */
export type BackgroundImage = {
  src: string;
  portrait: string;
};

export type HeroContent = {
  title: string;
  description: string;
  backgroundImage: BackgroundImage;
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
  src: string;
  /** 재생 전과 움직임 줄이기를 켠 방문자에게 보여 주는 대표 그림 */
  poster: string;
  /** 화면 읽기 프로그램이 읽는 영상 이름 */
  label: string;
};

/** 솔루션의 핵심 기술: 기술 목록과 옆에 두는 구동 영상 */
export type TechnologyContent = SectionContent<FeatureItem> & {
  video: VideoContent;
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
  /** 분석 영상. MRI 한 장과 CT 단면 네 장을 종합 리포트 그림 뒤에 흩어 둔다. */
  mri: ImageContent;
  ct: Record<"axial" | "sagittal" | "coronal" | "render", ImageContent>;
  /** 영상을 모아 만든 종합 리포트 그림. label은 화면 읽기 프로그램이 읽는 그림 설명이다. */
  report: { label: string };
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

/** 페이지 하나의 글. 모든 페이지는 맨 위 제목 영역(header)을 가진다. */
export type PageContent = {
  header: PageHeaderContent;
};

/** 임원진 페이지의 임원 소개 카드 */
export type LeadershipContent = {
  items: LeaderItem[];
};

/** research: 특허, 논문 / company: 사업 선정, 투자, 수상, 언론 보도, 인증 */
export type NewsCategory = "research" | "company";

export type NewsItem = {
  category: NewsCategory;
  title: string;
  /** 제목을 누르면 아래로 펼쳐지는 본문. 한 칸이 한 문단이다. */
  body: string[];
  /** YYYY-MM-DD. 일자가 정해지지 않았으면 YYYY-MM까지만 적는다. 정렬 기준이다. */
  date: string;
  /** 원문 주소. 있으면 본문 끝에 원문 링크를 붙인다. */
  url?: string;
  /** public 아래 이미지 경로. 없으면 기본 이미지를 보여 준다. */
  thumbnail?: string;
};

export type NewsTab = "all" | NewsCategory;

export type NewsSort = "latest" | "oldest";

export type NewsPageContent = PageContent & {
  /** 분류 이름. 탭과 소식에 같은 이름을 쓴다. */
  categoryLabels: Record<NewsCategory, string>;
  tabs: { value: NewsTab; label: string }[];
  /** 정렬 선택 칸의 이름. 화면 읽기 프로그램만 읽는다. */
  sortLabel: string;
  sortOptions: { value: NewsSort; label: string }[];
  /** 목록 아래 페이지 번호와 화살표의 이름. 화면 읽기 프로그램만 읽는다. */
  paginationLabels: { nav: string; previous: string; next: string };
  emptyMessage: string;
  /** 원문이 있는 소식에 붙는 링크 글자 */
  linkLabel: string;
  /** 링크 글자 뒤에 붙여 화면 읽기 프로그램만 읽는 안내 */
  newTabLabel: string;
};

export type ContactPageContent = PageContent & {
  /** 메일과 주소 앞에 붙는 이름 */
  labels: {
    email: string;
    address: string;
  };
};

/** 없는 주소로 들어왔을 때 보여 주는 화면 */
export type NotFoundPageContent = {
  title: string;
  description: string;
  homeLink: LinkItem;
};

export type FooterContent = {
  /** 회사 정보 줄. 컴퓨터 화면에서는 한 줄로 이어지고, 휴대폰에서는 한 항목씩 줄을 바꾼다. */
  companyInfo: { label: string; value: string }[];
  copyright: string;
};
