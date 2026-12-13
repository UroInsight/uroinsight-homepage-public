import Image from "next/image";
import MarkerList from "@/components/ui/MarkerList";
import Section from "@/components/ui/Section";
import { leadership } from "@/content/about";
import { sectionIds } from "@/content/routes";
import type { LeaderItem } from "@/content/types";
import { uiText } from "@/content/ui";
import LeaderCv from "./LeaderCv";

export default function Leadership() {
  return (
    // 주소에 #leadership을 붙여 들어오면 섹션 위 여백 중 48px을 헤더 뒤로 넘겨, 사진이 헤더 가까이에 오게 한다.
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
            <div className="flex flex-1 flex-col p-card">
              <div data-reveal>
                {/* 페이지 제목(h1) 바로 아래 제목이므로 h2로 둔다. */}
                <h2 className="text-title-2">
                  <LeaderName {...leader} />
                </h2>
                <p className="mt-2 font-medium">{leader.affiliation}</p>
                <MarkerList items={leader.career} className="mt-4 space-y-1.5 text-caption" />
              </div>
              {/* 카드마다 내용 길이가 달라도 버튼은 바닥에 정렬 */}
              <div className="mt-auto pt-6">
                <LeaderCv
                  title={<LeaderName {...leader} />}
                  openLabel={uiText.openCv}
                  closeLabel={uiText.closeModal}
                >
                  <div className="space-y-8">
                    {leader.cv.map((section) => (
                      <section key={section.title}>
                        <h3 className="text-small font-semibold text-accent">{section.title}</h3>
                        <MarkerList items={section.items} className="mt-3 space-y-2" />
                      </section>
                    ))}
                  </div>
                </LeaderCv>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** 임원 이름과 남색 직함. 카드 제목과 약력 모달 제목에 같이 쓴다. */
function LeaderName({ name, role }: Pick<LeaderItem, "name" | "role">) {
  return (
    <>
      {name} <span className="text-accent">{role}</span>
    </>
  );
}
