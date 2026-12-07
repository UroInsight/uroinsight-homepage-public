import { leaders } from "./leaders";
import type { Company } from "./types";

export const company: Company = {
  name: "(주)유로인사이트",
  nameEn: "UroInsight",
  logo: "/images/logo.svg",
  ceo: leaders.ceo.name,
  businessNumber: "764-81-04002",
  address: "서울 서대문구 신촌역로 29, 405호",
  addressEn: "405, 29 Sinchonyeok-ro, Seodaemun-gu, Seoul, Republic of Korea",
  email: "uroinsight@gmail.com",
  copyrightYear: 2026,
};

// 검색엔진이 대표 주소로 선택한 www 주소를 기준으로 사용
export const siteUrl = "https://www.uroinsight.ai";

export const siteMetadata = {
  title: company.nameEn,
  description: "CT와 MRI에서 진단의 단서를 찾는 의료 AI 기업",
};

export const footer = {
  // 바깥 배열 하나가 한 줄이다. 한 줄에 여러 항목을 넣으면 나란히 보임
  companyInfo: [
    [{ label: "대표:", value: company.ceo }],
    [{ label: "사업자등록번호:", value: company.businessNumber }],
    [{ label: "주소:", value: company.address }],
    [{ label: "E-mail:", value: company.email }],
  ],
  copyright: `© ${company.copyrightYear} ${company.nameEn}. All rights reserved.`,
};
