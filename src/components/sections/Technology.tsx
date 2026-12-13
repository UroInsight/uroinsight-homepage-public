import AutoplayVideo from "@/components/ui/AutoplayVideo";
import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { technology } from "@/content/solutions";

/**
 * 솔루션: 핵심 기술 세 가지와 구동 영상.
 * 컴퓨터에서는 왼쪽에 영상을 두고 오른쪽에 기술을 위아래로 쌓는다. 좁은 화면에서는 영상 다음에 기술이 온다.
 * 기술 사이에만 줄을 그어, 맨 위와 맨 아래에는 줄이 없다.
 */
export default function Technology() {
  return (
    <Section id={sectionIds.technology} tone="surface" heading={technology.heading}>
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
        <AutoplayVideo
          src={technology.video.src}
          label={technology.video.label}
          className="aspect-video w-full rounded-card border border-line bg-black"
        />
        <ol>
          {technology.items.map((item) => (
            <li
              key={item.title}
              className="py-5 not-first:border-t not-first:border-line-strong first:pt-0 last:pb-0"
            >
              <h3 data-reveal className="text-title-3">
                {item.title}
              </h3>
              {/* 설명 안의 줄바꿈(\n)은 문장 중간에서 줄 모양을 맞추는 것이라, 영상과 나란히 놓이는 넓은 화면(lg)에서만 끊는다. */}
              <p data-reveal className="mt-2 text-caption lg:whitespace-pre-line">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
