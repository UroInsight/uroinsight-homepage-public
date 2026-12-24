"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { linkStyles } from "@/components/ui/linkStyles";
import Tag from "@/components/ui/Tag";
import { company } from "@/content/company";
import { newsPage } from "@/content/news";
import type { NewsItem } from "@/content/types";
import { cn } from "@/lib/cn";

// 2026-08-03 → 2026.08.03, 2026-08 → 2026.08. 날짜 객체로 바꾸지 않아 시간대 때문에 하루가 밀리지 않는다.
const formatDate = (date: string) => date.split("-").join(".");

type Props = {
  item: NewsItem;
  /** 처음 화면에 보이는 사진은 기다리지 않고 바로 불러온다. */
  eagerPhoto?: boolean;
};

/**
 * 소식 한 건. 누르면 본문이 날짜 바로 아래로 펼쳐지고, 다시 누르면 접힌다.
 * 제목 묶음은 사진 높이의 가운데에 두고, 펼쳐도 제목과 사진은 그 자리에 그대로 있다. 본문만 아래로 내려온다.
 */
export default function NewsCard({ item, eagerPhoto = false }: Props) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const bodyId = useId();

  return (
    // 펼쳤을 때 바탕색이 글자에 바짝 붙지 않도록 좌우로 조금 넓힌다. 글자는 탭과 같은 세로선에 그대로 맞는다.
    <article
      className={cn(
        "group relative -mx-5 grid grid-cols-[1fr_7rem] gap-x-5 px-5 py-7 transition-colors md:-mx-6 md:grid-cols-[1fr_16rem] md:gap-x-12 md:px-6 md:py-8",
        open && "bg-surface",
      )}
    >
      {/* 칸 전체를 덮는 투명한 버튼. 본문만 버튼 위에 두어 글을 긁어 복사하거나 링크를 누를 수 있게 한다. */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        aria-labelledby={titleId}
        onClick={() => setOpen(!open)}
        className="absolute inset-0"
      />

      <div data-reveal className="pointer-events-none self-center">
        <Tag category={item.category}>{newsPage.categoryLabels[item.category]}</Tag>
        <h2
          id={titleId}
          className="mt-3 text-title-3 text-pretty transition-colors group-hover:text-link"
        >
          {item.title}
        </h2>
        <time dateTime={item.date} className="mt-2 block text-small text-caption tabular-nums">
          {formatDate(item.date)}
        </time>
      </div>

      <Photo src={item.thumbnail} eager={eagerPhoto} />

      {/* 접혀 있는 동안에는 inert로 막아, 보이지 않는 링크에 키보드가 닿거나 본문이 읽히지 않게 한다. */}
      <div id={bodyId} inert={!open} className="relative col-span-2 unfold md:col-span-1">
        <div className="overflow-hidden">
          {/* 높이가 늘어나는 동안 글도 날짜 쪽에서 살짝 내려오며 자리 잡는다. */}
          <div
            className={cn(
              "max-w-2xl space-y-4 pt-6 text-pretty text-caption transition-[translate] motion-reduce:transition-none md:pt-4",
              open
                ? "duration-(--unfold-open) ease-(--ease-enter)"
                : "-translate-y-3 duration-(--unfold-close) ease-(--ease-move)",
            )}
          >
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={linkStyles({ className: "inline-block underline underline-offset-4" })}
              >
                {newsPage.linkLabel}
                <span className="sr-only"> {newsPage.newTabLabel}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** 소식 사진. 칸의 오른쪽에 두고, 펼쳐도 크기와 자리가 바뀌지 않는다. */
function Photo({ src, eager }: { src?: string; eager: boolean }) {
  return (
    <div className="pointer-events-none relative aspect-16/10 self-start overflow-clip rounded-card bg-surface">
      {src ? (
        // 스크롤에 맞춘 크기(data-photo)는 transform, 마우스를 올렸을 때 크기는 scale이라 서로 부딪히지 않는다.
        // 사진은 글자색보다 크게 움직이므로 기본 전환 시간보다 조금 더 천천히 커진다.
        <Image
          data-photo
          loading={eager ? "eager" : "lazy"}
          src={src}
          alt=""
          fill
          sizes="(min-width: 768px) 16rem, 7rem"
          className="object-cover transition-[scale] duration-300 group-hover:scale-105"
        />
      ) : (
        <Image
          src={company.logo}
          alt=""
          width={36}
          height={38}
          className="absolute inset-0 m-auto opacity-30"
        />
      )}
    </div>
  );
}
