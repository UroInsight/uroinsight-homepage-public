import AutoplayVideo from "@/components/ui/AutoplayVideo";
import Carousel from "@/components/ui/Carousel";
import Section from "@/components/ui/Section";
import Tag from "@/components/ui/Tag";
import { sectionIds } from "@/content/routes";
import { solutions } from "@/content/solutions";
import { uiText } from "@/content/ui";

export default function Solutions() {
  return (
    <Section id={sectionIds.solutions} tone="surface" heading={solutions.heading}>
      <Carousel
        slides={[
          {
            label: solutions.video.label,
            content: (
              <AutoplayVideo
                src={solutions.video.src}
                label={solutions.video.label}
                className="aspect-video w-full rounded-card border border-line bg-black"
              />
            ),
          },
          { label: solutions.modulesLabel, content: <ModuleCards /> },
        ]}
        prevLabel={uiText.prevSlide}
        nextLabel={uiText.nextSlide}
      />
    </Section>
  );
}

function ModuleCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {solutions.items.map((item) => (
        <article
          key={item.id}
          className="flex flex-col rounded-card border border-line bg-white p-card"
        >
          <div data-reveal>
            <p className="text-label font-semibold text-accent tabular-nums">{item.code}</p>
            <h3 className="mt-1 text-title-2">{item.name}</h3>
            <p className="mt-3 whitespace-pre-line text-caption">{item.description}</p>
          </div>
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {item.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
