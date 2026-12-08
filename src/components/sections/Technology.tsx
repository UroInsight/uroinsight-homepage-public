import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { technology } from "@/content/solutions";

export default function Technology() {
  return (
    <Section id={sectionIds.technology} heading={technology.heading}>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {technology.items.map((item) => (
          <li key={item.title} className="border-t-2 border-line-strong pt-6">
            <h3 data-reveal className="text-title-3">
              {item.title}
            </h3>
            <p data-reveal className="mt-2 whitespace-pre-line text-caption">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
