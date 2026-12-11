import FigureSplit from "@/components/ui/FigureSplit";
import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { technology } from "@/content/solutions";

/**
 * 솔루션: 핵심 기술.
 */
export default function Technology() {
  return (
    <Section id={sectionIds.technology} heading={technology.heading}>
      <FigureSplit image={technology.image}>
        <ol className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
          {technology.items.map((item) => (
            <li key={item.title} className="border-t border-line-strong py-5">
              <h3 data-reveal className="text-title-3">
                {item.title}
              </h3>
              <p data-reveal className="mt-2 whitespace-pre-line text-caption">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </FigureSplit>
    </Section>
  );
}
