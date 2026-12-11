import { cn } from "@/lib/cn";

/** 본문 안의 작은 글자 링크(자세히 보기, 약력 보기). 파란 글자이고, 올리면 남색이 된다. */
export function linkStyles({ className }: { className?: string } = {}) {
  return cn(
    "text-small font-semibold text-link transition-colors hover:text-link-hover",
    className,
  );
}
