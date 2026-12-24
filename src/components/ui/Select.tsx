"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import ListMarker from "./ListMarker";

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  /** 화면에는 보이지 않고 화면 낭독기가 읽는 이름 */
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
  className?: string;
};

/**
 * 하나를 고르는 상자. 기본 select는 펼친 목록을 브라우저가 그려 모양을 맞출 수 없어 직접 그린다.
 * 키보드 초점은 늘 버튼에 두고, 위아래 화살표로 옮기고 Enter나 스페이스로 고르고 Esc로 닫는다.
 */
export default function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: Props<T>) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const selectedIndex = options.findIndex((option) => option.value === value);
  /** 마우스나 화살표가 가리키는 항목 */
  const [activeIndex, setActiveIndex] = useState(selectedIndex);

  const openMenu = () => {
    setActiveIndex(selectedIndex);
    setOpen(true);
  };
  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (!open) {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      openMenu();
    } else if (event.key === "ArrowDown") setActiveIndex(Math.min(activeIndex + 1, last));
    else if (event.key === "ArrowUp") setActiveIndex(Math.max(activeIndex - 1, 0));
    else if (event.key === "Home") setActiveIndex(0);
    else if (event.key === "End") setActiveIndex(last);
    else if (event.key === "Enter" || event.key === " ") choose(activeIndex);
    else if (event.key === "Escape") setOpen(false);
    else return;
    event.preventDefault();
  };

  return (
    <div className={cn("relative text-small", className)}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${activeIndex}` : undefined}
        onClick={(event) => {
          // 사파리는 버튼을 눌러도 초점을 주지 않는다. 초점이 있어야 바깥을 눌렀을 때 닫힌다(onBlur).
          event.currentTarget.focus();
          if (open) setOpen(false);
          else openMenu();
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => setOpen(false)}
        className="flex w-full items-center justify-between gap-2 rounded-control border border-line bg-white px-4 py-2.5 font-medium text-body transition-colors hover:border-control-border aria-expanded:border-control-border"
      >
        {options[selectedIndex].label}
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className={cn(
            "size-4 text-muted transition-transform motion-reduce:transition-none",
            open && "rotate-180",
          )}
        >
          <path
            d="m4 6 4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        // 목록을 눌러도 버튼이 초점을 잃지 않게 한다. 잃으면 고르기 전에 닫힌다.
        onMouseDown={(event) => event.preventDefault()}
        className={cn(
          "absolute inset-x-0 top-full z-10 mt-3 rounded-card border border-line bg-white p-1.5 shadow-menu transition-[opacity,translate,visibility] ease-(--ease-enter) motion-reduce:transition-none",
          !open && "invisible -translate-y-1 opacity-0",
        )}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === selectedIndex}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => choose(index)}
            className={cn(
              "flex cursor-pointer items-start justify-between rounded-control px-3 py-2 transition-colors",
              index === selectedIndex ? "font-semibold text-accent" : "text-caption",
              index === activeIndex && "bg-tag-company/60",
            )}
          >
            {option.label}
            {index === selectedIndex && <ListMarker />}
          </li>
        ))}
      </ul>
    </div>
  );
}
