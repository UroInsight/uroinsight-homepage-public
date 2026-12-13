"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonStyles } from "@/components/ui/buttonStyles";
import AppLink from "@/components/ui/AppLink";
import { cn } from "@/lib/cn";
import type { LinkItem } from "@/content/types";
import NavLink from "./NavLink";

type Props = {
  items: LinkItem[];
  /** 메뉴 맨 아래에 버튼으로 따로 두는 링크(문의하기) */
  action: LinkItem;
  openLabel: string;
  closeLabel: string;
};

// 버튼의 세 줄. 열리면 가운데 줄은 사라지고 위아래 줄이 X 모양으로 겹친다.
const bar =
  "absolute left-3 h-0.5 w-5 bg-current transition-[translate,rotate,opacity] ease-out motion-reduce:transition-none";

export default function MobileMenu({ items, action, openLabel, closeLabel }: Props) {
  const pathname = usePathname();
  // 메뉴를 연 페이지의 주소를 기억한다. 뒤로 가기 등으로 주소가 바뀌면 자동으로 닫힌 상태가 된다.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  // 주소가 바뀌어 닫혔으면 기억한 주소도 지운다. 남겨 두면 나중에 그 주소로 다시 왔을 때 메뉴가 저절로 열린다.
  if (openedAt !== null && openedAt !== pathname) setOpenedAt(null);
  const open = openedAt === pathname;
  const close = () => setOpenedAt(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // 열려 있는 동안 Esc를 누르면 닫고, 메뉴 버튼으로 돌아간다.
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenedAt(null);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        // 손가락으로 누르기 편하게 44px로 둔다. 오른쪽 여백은 아이콘이 본문 끝선에 맞도록 당긴다.
        className="relative -mr-3 size-11 text-body"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenedAt(open ? null : pathname)}
      >
        <span className={cn(bar, "top-[15px]", open && "translate-y-1.5 rotate-45")} />
        <span className={cn(bar, "top-[21px]", open && "opacity-0")} />
        <span className={cn(bar, "top-[27px]", open && "-translate-y-1.5 -rotate-45")} />
      </button>

      {/* 메뉴 뒤 화면 전체를 살짝 어둡게 한다. 헤더보다 뒤에 깔린다. 누르면 닫힌다. */}
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-0 -z-20 bg-overlay/35 transition-[opacity,visibility] motion-reduce:transition-none",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        onClick={close}
      />

      <nav
        id="mobile-menu"
        // 닫혀 있을 때는 보이지 않고 키보드로도 들어가지 않는다. 열려 있는 동안 뒤 페이지 스크롤은 globals.css가 막는다.
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full overscroll-contain border-b border-line bg-white px-5 pt-2 pb-5 shadow-menu transition-[opacity,translate,visibility] ease-out motion-reduce:transition-none",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0",
        )}
      >
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                className="group flex min-h-13 items-center font-medium text-caption aria-[current=page]:font-semibold aria-[current=page]:text-accent"
                onClick={close}
              >
                {/* 현재 페이지 표시: 컴퓨터 화면과 같은 파란 사각형. 컴퓨터 메뉴(NavLink)보다 글자가 커서(16px, 14px) 위치 값이 조금 다르다.
                    휴대폰 메뉴에서는 사각형이 미끄러지는 움직임이 없으므로 NavLink의 marker 대신 CSS로 그린다. */}
                <span className="relative after:absolute after:top-1 after:-right-2.5 after:hidden after:size-marker after:bg-marker group-aria-[current=page]:after:block">
                  {item.label}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
        <AppLink
          href={action.href}
          className={buttonStyles({ className: "mt-3 w-full text-center" })}
          onClick={close}
        >
          {action.label}
        </AppLink>
      </nav>
    </div>
  );
}
