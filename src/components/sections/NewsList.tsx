"use client";

import { useRef, useState } from "react";
import Pagination from "@/components/ui/Pagination";
import Select from "@/components/ui/Select";
import { newsPage } from "@/content/news";
import type { NewsItem, NewsSort, NewsTab } from "@/content/types";
import NewsCard from "./NewsCard";

/** 처음 화면에 보일 수 있어 바로 불러올 사진 수 */
const EAGER_PHOTOS = 2;
/** 한 페이지에 보여 줄 소식 수 */
const PAGE_SIZE = 10;

// 탭과 정렬은 페이지 이동 없이 브라우저에서 바로 바꾼다.
export default function NewsList({ items }: { items: NewsItem[] }) {
  const [tab, setTab] = useState<NewsTab>("all");
  const [sort, setSort] = useState<NewsSort>("latest");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const visibleItems = items
    .filter((item) => tab === "all" || item.category === tab)
    .sort((a, b) => b.date.localeCompare(a.date));
  // 날짜가 같은 소식끼리도 순서가 정확히 뒤집히도록, 최신순으로 세운 뒤 통째로 뒤집는다.
  if (sort === "oldest") visibleItems.reverse();

  const pageCount = Math.ceil(visibleItems.length / PAGE_SIZE);
  const pageItems = visibleItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // 탭이나 정렬을 바꾸면 1페이지부터 다시 보여 준다.
  const changeTab = (next: NewsTab) => {
    setTab(next);
    setPage(1);
  };
  const changeSort = (next: NewsSort) => {
    setSort(next);
    setPage(1);
  };
  // 번호는 목록 맨 아래에 있으므로, 페이지를 넘기면 새 목록의 첫 소식이 보이게 위로 올린다.
  const changePage = (next: number) => {
    setPage(next);
    topRef.current?.scrollIntoView({ behavior: "instant" });
  };

  return (
    <div ref={topRef} className="scroll-mt-6">
      <div className="flex items-end justify-between gap-4 border-b border-line">
        <div className="flex gap-6">
          {newsPage.tabs.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={tab === t.value}
              onClick={() => changeTab(t.value)}
              className="relative py-3 font-medium text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:scale-x-0 after:bg-current after:transition-transform hover:text-body aria-pressed:text-body aria-pressed:after:scale-x-100 motion-reduce:after:transition-none"
            >
              {t.label}
            </button>
          ))}
        </div>

        <Select
          label={newsPage.sortLabel}
          value={sort}
          options={newsPage.sortOptions}
          onChange={changeSort}
          className="mb-2 w-32 shrink-0 md:w-40"
        />
      </div>

      {visibleItems.length > 0 ? (
        // 탭, 정렬, 페이지를 바꾸면 목록을 새로 그려, 글자가 위에서부터 다시 떠오르게 한다(RevealText). 펼친 소식도 모두 접힌다.
        <ul key={`${tab}-${sort}-${page}`} className="divide-y divide-line">
          {pageItems.map((item, index) => (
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

      {pageCount > 0 && (
        <Pagination
          labels={newsPage.paginationLabels}
          page={page}
          pageCount={pageCount}
          onChange={changePage}
          className="border-t border-line pt-8"
        />
      )}
    </div>
  );
}
