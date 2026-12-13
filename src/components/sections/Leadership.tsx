import Image from "next/image";
import ListMarker from "@/components/ui/ListMarker";
import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { leadership } from "@/content/about";
import { uiText } from "@/content/ui";
import LeaderCv from "./LeaderCv";

export default function Leadership() {
  return (
    <Section id={sectionIds.leadership} sectionClassName="-scroll-mt-12">
      <ul className="grid gap-6 md:grid-cols-3">
        {leadership.items.map((leader) => (
          <li
            key={leader.name}
            className="flex flex-col overflow-hidden rounded-card border border-line bg-white"
          >
            <div className="relative aspect-4/3 md:aspect-square">
              <Image
                src={leader.image}
                alt={`${leader.name} ${leader.role}`}
                fill
                sizes="(min-width: 1152px) 360px, (min-width: 768px) 31vw, 100vw"
                quality={90}
                className="object-cover object-top"
              />
            </div>
            <div data-reveal className="flex flex-1 flex-col p-card">
              {/* 페이지 제목(h1) 바로 아래 제목이므로 h2로 둔다. */}
              <h2 className="text-title-2">
                {leader.name} <span className="text-accent">{leader.role}</span>
              </h2>
              <p className="mt-2 font-medium">{leader.affiliation}</p>
              <ul className="mt-4 space-y-1.5 text-base text-caption">
                {leader.career.map((item) => (
                  <li key={item} className="flex gap-2">
                    <ListMarker />
                    {item}
                  </li>
                ))}
              </ul>
              {/* 카드마다 내용 길이가 달라도 버튼은 바닥에 정렬 */}
              <div className="mt-auto pt-6">
                <LeaderCv
                  leader={leader}
                  openLabel={uiText.openCv}
                  closeLabel={uiText.closeModal}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
