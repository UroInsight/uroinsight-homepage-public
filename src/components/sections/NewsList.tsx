"use client";

import { useState } from "react";
import { newsPage } from "@/content/news";
import type { NewsItem, NewsSort, NewsTab } from "@/content/types";
import NewsCard from "./NewsCard";

/** 처음 화면에 보일 수 있어 바로 불러올 사진 수 */
const EAGER_PHOTOS = 2;

// 탭과 정렬은 페이지 이동 없이 브라우저에서 바로 바꾼다.
export default function NewsList({ items }: { items: NewsItem[] }) {
  const [tab, setTab] = useState<NewsTab>("all");
  const [sort, setSort] = useState<NewsSort>("latest");

  const visibleItems = items
    .filter((item) => tab === "all" || item.category === tab)
    .sort((a, b) => b.date.localeCompare(a.date));
  // 날짜가 같은 소식끼리도 순서가 정확히 뒤집히도록, 최신순으로 세운 뒤 통째로 뒤집는다.
  if (sort === "oldest") visibleItems.reverse();

  return (
    <div>
      <div className="flex items-center justify-between gap-4 border-b border-line">
        <div className="flex gap-6">
          {newsPage.tabs.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={tab === t.value}
              onClick={() => setTab(t.value)}
              className="relative py-3 font-medium text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:scale-x-0 after:bg-current after:transition-transform hover:text-body aria-pressed:text-body aria-pressed:after:scale-x-100 motion-reduce:after:transition-none"
            >
              {t.label}
            </button>
          ))}
        </div>

        <label className="sr-only" htmlFor="news-sort">
          {newsPage.sortLabel}
        </label>
        <select
          id="news-sort"
          value={sort}
          onChange={(e) => setSort(e.target.value as NewsSort)}
          // 윈도우 어두운 모드에서도 흰 바탕에 어두운 글자로 보이도록 색을 정해 둔다.
          className="rounded-control border border-control-border bg-white px-3 py-1.5 text-small text-body"
        >
          {newsPage.sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {visibleItems.length > 0 ? (
        // 탭이나 정렬을 바꾸면 목록을 새로 그려, 글자가 위에서부터 다시 떠오르게 한다(RevealText). 펼친 소식도 모두 접힌다.
        <ul key={`${tab}-${sort}`} className="divide-y divide-line">
          {visibleItems.map((item, index) => (
            <li key={item.title}>
              <NewsCard item={item} eagerPhoto={index < EAGER_PHOTOS} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-card border border-line py-20 text-center text-caption">
          {newsPage.emptyMessage}
        </p>
      )}
    </div>
  );
}
