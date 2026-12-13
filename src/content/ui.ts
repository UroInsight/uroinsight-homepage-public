import type { BackgroundImage, ImageContent } from "./types";

/** 홈을 뺀 모든 페이지 제목 영역에 까는 이미지. 홈 첫 화면 이미지는 home.ts의 hero에 있다. */
export const pageHeaderImage: BackgroundImage = {
  src: "/images/web-bg.jpg",
  portrait: "/images/web-bg-portrait.jpg",
};

/** 카카오톡, 슬랙 등에 링크를 붙였을 때 보이는 미리보기 그림. 홈 첫 화면 이미지 위에 로고와 첫 화면 제목을 얹었다. */
export const shareImage: ImageContent = {
  src: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "유로인사이트 로고와 From Image To Insight 문구, CT 촬영 장면 그림",
};

export const uiText = {
  skipToContent: "본문 바로가기",
  openMenu: "메뉴 열기",
  closeMenu: "메뉴 닫기",
  openCv: "약력 보기",
  closeModal: "닫기",
};
