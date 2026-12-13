"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import AppLink from "@/components/ui/AppLink";

type Props = React.ComponentProps<typeof AppLink> & {
  /** 현재 페이지일 때 글자 오른쪽 위에 파란 사각형을 붙인다. 페이지를 옮기면 이 사각형이 다음 메뉴로 미끄러져 간다. */
  marker?: boolean;
};

/**
 * 사이트 메뉴 링크. 지금 보고 있는 페이지의 메뉴에 aria-current="page"를 붙인다.
 * 모양은 부르는 쪽에서 `aria-[current=page]:` 클래스로 정한다.
 * 지금 보고 있는 페이지의 메뉴를 누르면 Next.js는 아무것도 하지 않으므로, 맨 위로 부드럽게 올린다.
 */
export default function NavLink({ href, marker = false, onClick, children, ...props }: Props) {
  const pathname = usePathname();
  // 홈은 정확히 같을 때만, 나머지는 하위 주소(/news/글)까지 같은 메뉴로 본다.
  const isCurrent =
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || href !== pathname) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AppLink
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      onClick={handleClick}
      {...props}
    >
      {children}
      {marker && isCurrent && (
        // 페이지를 옮기면 이전 메뉴의 사각형과 새 메뉴의 사각형을 같은 이름으로 이어 미끄러지게 한다
        // (모양은 globals.css의 nav-marker).
        <ViewTransition name="nav-marker">
          <span
            aria-hidden="true"
            className="absolute top-1.5 -right-[9px] size-marker bg-marker"
          />
        </ViewTransition>
      )}
    </AppLink>
  );
}
