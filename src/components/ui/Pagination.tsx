import { cn } from "@/lib/cn";

type Props = {
  /** 화면에는 보이지 않고 화면 낭독기가 읽는 이름들 */
  labels: { nav: string; previous: string; next: string };
  /** 지금 보고 있는 페이지. 1부터 센다. */
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  className?: string;
};

/** 목록 아래의 페이지 번호. 지금 페이지는 글자를 키우고 밑줄을 긋는다. */
export default function Pagination({ labels, page, pageCount, onChange, className }: Props) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <nav aria-label={labels.nav} className={cn("flex items-center justify-center", className)}>
      <ArrowButton
        label={labels.previous}
        path="m10 4-4 4 4 4"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      />
      <ol className="flex">
        {pages.map((number) => (
          <li key={number}>
            {/* 칸 크기를 고정해, 글자가 커져도 옆 번호가 밀리지 않는다. */}
            <button
              type="button"
              aria-current={number === page ? "page" : undefined}
              onClick={() => number !== page && onChange(number)}
              className={cn(
                "relative flex size-11 items-center justify-center tabular-nums transition-colors",
                number === page
                  ? "text-title-3 text-body after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:bg-current"
                  : "font-medium text-muted hover:text-body",
              )}
            >
              {number}
            </button>
          </li>
        ))}
      </ol>
      <ArrowButton
        label={labels.next}
        path="m6 4 4 4-4 4"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      />
    </nav>
  );
}

type ArrowButtonProps = { label: string; path: string; disabled: boolean; onClick: () => void };

function ArrowButton({ label, path, disabled, onClick }: ArrowButtonProps) {
  return (
    // disabled를 쓰면 마지막 페이지에 닿는 순간 키보드 초점이 사라져, aria-disabled로 알리고 누름만 막는다.
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={() => !disabled && onClick()}
      className="flex size-11 items-center justify-center text-muted transition-colors hover:text-body aria-disabled:cursor-default aria-disabled:text-muted aria-disabled:opacity-40"
    >
      <svg viewBox="0 0 16 16" aria-hidden className="size-5">
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
