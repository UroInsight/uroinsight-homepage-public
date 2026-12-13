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
            {/* 설명 안의 줄바꿈(\n)은 문장과 문장 사이라서 화면 폭과 상관없이 늘 끊는다. */}
            <p data-reveal className="mt-2 whitespace-pre-line text-caption">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
