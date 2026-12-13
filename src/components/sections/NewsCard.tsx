import Image from "next/image";
import { company } from "@/content/company";
import { newsPage } from "@/content/news";
import type { NewsItem } from "@/content/types";

// 2026-08-03 → 2026.08.03. 날짜 객체로 바꾸지 않아 시간대 때문에 하루가 밀리지 않는다.
const formatDate = (date: string) => date.split("-").join(".");

// 소식 한 건. 줄 전체가 원문 링크다.
export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-5 py-8 md:flex-row md:items-center md:gap-8"
    >
      <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden rounded-card bg-surface md:w-72">
        {item.thumbnail ? (
          // 사진은 글자색보다 크게 움직이므로 기본 전환 시간보다 조금 더 천천히 커진다.
          <Image
            src={item.thumbnail}
            alt=""
            fill
            sizes="(min-width: 768px) 18rem, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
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

      <div data-reveal className="min-w-0">
        <h2 className="line-clamp-2 text-title-3 transition-colors group-hover:text-link">
          {item.title}
          <span className="sr-only"> {newsPage.newTabLabel}</span>
        </h2>
        <p className="mt-2 line-clamp-3 text-caption">{item.summary}</p>
        <time dateTime={item.date} className="mt-4 block text-small text-caption">
          {formatDate(item.date)}
        </time>
      </div>
    </a>
  );
}
