import { routes } from "./routes";
import type { ContactPageContent } from "./types";

// 문의하기. 메일 주소와 회사 주소는 company.ts에서 가져온다.
export const contactPage: ContactPageContent = {
  // 맨 위 제목 영역
  header: {
    title: routes.contact.label,
    description: "궁금하신 점은 메일을 통해 문의해주세요.",
  },
  labels: {
    email: "메일",
    address: "주소",
  },
};
