import { company } from "./company";
import { routes } from "./routes";
import type { ContactContent } from "./types";

export const contact: ContactContent = {
  // 페이지 맨 위 제목 영역
  header: {
    title: routes.contact.label,
    description: "제품과 협업에 관한 문의를 기다립니다.",
  },
  groups: [
    {
      title: "주소 / Address",
      items: [{ value: company.address }, { value: company.addressEn }],
    },
    {
      title: "연락처 / Contact",
      items: [{ label: "E-mail", value: company.email }],
    },
  ],
};
