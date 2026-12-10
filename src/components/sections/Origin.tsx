import Section from "@/components/ui/Section";
import { origin } from "@/content/home";
import { sectionIds } from "@/content/routes";

// 홈: 유로인사이트를 시작하게 된 진료 현장의 세 가지 문제. 컴퓨터에서는 세 칸을 나란히 둔다.
// 글자 나타나기는 칸 단위로 걸어, 세 칸이 짧은 간격으로 함께 나타나게 한다.
export default function Origin() {
  return (
    <Section id={sectionIds.origin} tone="surface" heading={origin.heading}>
      <ul className="grid border-t border-line-strong md:grid-cols-3">
        {origin.items.map((item) => (
          <li
            key={item.title}
            data-reveal
            className="border-line py-6 not-first:border-t md:pr-6 md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-6"
          >
            <h3 className="text-title-3">{item.title}</h3>
            <p className="mt-3 text-caption">{item.problem}</p>
            <p className="mt-4 font-semibold text-accent">{item.approach}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
