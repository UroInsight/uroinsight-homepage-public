import { routes } from "./routes";
import type { ContactContent } from "./types";

// 문의하기. 메일 주소와 회사 주소는 company.ts에서 가져온다.
export const contact: ContactContent = {
  // 맨 위 제목 영역
  header: {
    title: routes.contact.label,
    description: "문의는 메일로 보내 주세요.",
  },
  labels: {
    email: "메일",
    address: "주소",
  },
};
