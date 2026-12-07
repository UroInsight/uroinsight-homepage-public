import { company } from "./company";
import type { ContactContent } from "./types";

export const contact: ContactContent = {
  heading: {
    label: "Contact",
    title: "문의하기",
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
