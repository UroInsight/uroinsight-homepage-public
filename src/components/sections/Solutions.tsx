import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { solutions } from "@/content/solutions";

// 솔루션: 모듈 목록. 컴퓨터에서는 두 줄로 놓는다.
export default function Solutions() {
  return (
    <Section id={sectionIds.solutions} heading={solutions.heading}>
      <ul className="grid gap-x-12 md:grid-cols-2">
        {solutions.items.map((item) => (
          <li key={item.id} className="border-t border-line-strong pt-6 pb-8">
            <p data-reveal className="text-label font-semibold text-accent tabular-nums">
              {item.code}
            </p>
            <h3 data-reveal className="mt-1 text-title-3">
              {item.name}
            </h3>
            <p data-reveal className="mt-2 text-caption">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
