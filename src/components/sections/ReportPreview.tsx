import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { report } from "@/content/home";
import { sectionIds } from "@/content/routes";

/**
 * 홈: 분석 결과를 종합 리포트로 받는다는 것을 보여 주는 섹션.
 * 오른쪽 리포트는 어떤 항목이 들어가는지만 보여 주는 그림이며, 눈금 위 표시는 실제 수치가 아니다.
 */
export default function ReportPreview() {
  const { sheet } = report;

  return (
    <Section id={sectionIds.report}>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading {...report.heading} />
        </div>

        <figure className="overflow-hidden rounded-card border border-line bg-white lg:col-span-7">
          <div className="flex items-baseline justify-between gap-3 bg-hero px-card py-5 text-white">
            <p className="text-title-3">{sheet.title}</p>
            <p className="text-label text-on-dark-muted">{sheet.badge}</p>
          </div>
          <ul className="px-card pt-2">
            {sheet.items.map((item) => (
              <li
                key={item.label}
                className="grid grid-cols-[minmax(0,1fr)_40%] items-center gap-4 border-b border-line py-3.5 text-small last:border-b-0"
              >
                {item.label}
                <span
                  aria-hidden
                  className="relative h-2 rounded-full bg-surface ring-1 ring-line ring-inset"
                >
                  <span
                    className="absolute -top-1 h-4 w-1 rounded-full bg-figure"
                    style={{ left: `${item.position}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
          <figcaption className="border-t border-line px-card pt-4 pb-card text-small text-caption">
            {sheet.note}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
