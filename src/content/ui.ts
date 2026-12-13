import type { BackgroundImage } from "./types";

/** 홈을 뺀 모든 페이지 제목 영역에 까는 이미지. 홈 첫 화면 이미지는 home.ts의 hero에 있다. */
export const pageHeaderImage: BackgroundImage = {
  src: "/images/web-bg.jpg",
  portrait: "/images/web-bg-portrait.jpg",
};

export const uiText = {
  skipToContent: "본문 바로가기",
  openMenu: "메뉴 열기",
  closeMenu: "메뉴 닫기",
  openCv: "약력 보기",
  closeModal: "닫기",
};
