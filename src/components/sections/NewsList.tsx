"use client";

import { useState } from "react";
import { newsPage } from "@/content/news";
import type { NewsItem, NewsSort, NewsTab } from "@/content/types";
import NewsCard from "./NewsCard";

// 탭과 정렬은 페이지 이동 없이 브라우저에서 바로 바꾼다.
export default function NewsList({ items }: { items: NewsItem[] }) {
  const [tab, setTab] = useState<NewsTab>("all");
  const [sort, setSort] = useState<NewsSort>("latest");

  const visibleItems = items
    .filter((item) => tab === "all" || item.category === tab)
    .sort((a, b) =>
      sort === "latest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
    )
    // 페이지 번호를 붙이기 전까지는 첫 페이지만 보여 준다.
    .slice(0, newsPage.pageSize);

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
        <ul className="divide-y divide-line">
          {visibleItems.map((item) => (
            <li key={item.title}>
              <NewsCard item={item} />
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
