import Section from "@/components/ui/Section";
import { company } from "@/content/company";
import { contactPage } from "@/content/contact";
import { sectionIds } from "@/content/routes";

const { labels } = contactPage;

/**
 * 문의하기 본문. 메일 주소와 회사 주소만 보여 준다.
 * 컴퓨터에서는 두 칸을 나란히, 휴대폰에서는 위아래로 둔다. 연락은 메일로 받으므로 메일 주소를 더 크게 쓴다.
 */
export default function Contact() {
  return (
    <Section id={sectionIds.contact}>
      <dl className="grid border-t border-line-strong md:grid-cols-2">
        <div className="py-8 md:pr-12">
          <dt data-reveal className="text-small font-semibold text-caption">
            {labels.email}
          </dt>
          <dd data-reveal className="mt-3 text-title-2 [overflow-wrap:anywhere] text-accent">
            {company.email}
          </dd>
        </div>

        <div className="border-t border-line py-8 md:border-t-0 md:border-l md:pl-12">
          <dt data-reveal className="text-small font-semibold text-caption">
            {labels.address}
          </dt>
          <dd data-reveal className="mt-3">
            <p className="text-lead">{company.address}</p>
            <p className="mt-1 text-base text-caption">{company.addressEn}</p>
          </dd>
        </div>
      </dl>
    </Section>
  );
}
