"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import type { LinkItem } from "@/content/types";
import NavLink from "./NavLink";

type Props = {
  items: LinkItem[];
  openLabel: string;
  closeLabel: string;
};

export default function MobileMenu({ items, openLabel, closeLabel }: Props) {
  const pathname = usePathname();
  // 메뉴를 연 페이지의 주소를 기억한다. 뒤로 가기 등으로 주소가 바뀌면 자동으로 닫힌 상태가 된다.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const close = () => setOpenedAt(null);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="p-2"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenedAt(open ? null : pathname)}
      >
        <span className="block h-0.5 w-5 bg-current" />
        <span className="mt-1.5 block h-0.5 w-5 bg-current" />
        <span className="mt-1.5 block h-0.5 w-5 bg-current" />
      </button>

      {open && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-line bg-white px-5 py-4"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          {items.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="block py-3 font-medium text-caption decoration-2 underline-offset-8 aria-[current=page]:text-body aria-[current=page]:underline"
              onClick={close}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
