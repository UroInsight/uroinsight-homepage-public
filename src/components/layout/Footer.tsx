import Image from "next/image";
import Container from "@/components/ui/Container";
import { company, footer } from "@/content/company";

export default function Footer() {
  return (
    <footer className="bg-footer text-small text-on-dark-muted">
      <Container className="pt-10 pb-8 md:pt-14 md:pb-10">
        {/* 어두운 배경 위에서는 로고 전체(사각형 포함)를 흰색으로 쓴다.
            헤더 로고와 같은 파일이라 이미 받아 둔 것을 다시 쓴다. Next.js는 같은 주소의 이미지를 하나로 보므로
            여기를 lazy로 두면 첫 화면의 헤더 로고까지 lazy로 여겨 LCP 경고를 낸다. 그래서 헤더와 같이 eager로 둔다. */}
        <Image
          src={company.logoFull}
          alt={company.nameEn}
          width={128}
          height={25}
          loading="eager"
          className="brightness-0 invert"
        />

        <div className="mt-8 flex flex-col gap-1.5 border-t border-on-dark-line pt-6 md:mt-12 md:flex-row md:flex-wrap md:gap-x-7">
          <p>{company.name}</p>
          {/* 회사 이름과 같은 줄에 이어지도록 목록 자체는 상자를 만들지 않는다. */}
          <dl className="contents">
            {footer.companyInfo.map((info) => (
              <div key={info.label} className="flex gap-2">
                <dt>{info.label}</dt>
                <dd className="text-on-dark">{info.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-6 text-fine">{footer.copyright}</p>
      </Container>
    </footer>
  );
}
