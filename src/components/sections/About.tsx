import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { about } from "@/content/about";

export default function About() {
  return (
    <Section id={sectionIds.about} heading={about.heading}>
      <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
        {about.items.map((item) => (
          <li key={item.title} className="bg-white p-card">
            <h3 data-reveal className="text-title-2">
              {item.title}
            </h3>
            <p data-reveal className="mt-3 whitespace-pre-line text-caption">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
