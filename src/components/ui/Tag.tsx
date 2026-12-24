import type { NewsCategory } from "@/content/types";
import { cn } from "@/lib/cn";

const categoryStyles: Record<NewsCategory, string> = {
  company: "bg-tag-company text-tag-company-text",
  research: "bg-tag-research text-tag-research-text",
};

type Props = {
  category: NewsCategory;
  children: React.ReactNode;
};

/** 제목 위에 작게 붙이는 분류 이름. 분류마다 색이 달라 목록을 훑을 때 바로 구분된다. */
export default function Tag({ category, children }: Props) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-2.5 py-0.5 text-label font-medium",
        categoryStyles[category],
      )}
    >
      {children}
    </span>
  );
}
