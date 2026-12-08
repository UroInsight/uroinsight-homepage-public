"use client";

import { usePathname } from "next/navigation";
import AppLink from "@/components/ui/AppLink";

type Props = React.ComponentProps<typeof AppLink> & {
  /** 현재 페이지일 때 글자 오른쪽 위에 파란 사각형을 붙인다. 페이지를 옮기면 이 사각형이 다음 메뉴로 미끄러져 간다. */
  marker?: boolean;
};

/**
 * 지금 보고 있는 페이지의 메뉴에 aria-current="page"를 붙인다.
 * 모양은 부르는 쪽에서 `aria-[current=page]:` 클래스로 정한다.
 */
export default function NavLink({ href, marker = false, children, ...props }: Props) {
  const pathname = usePathname();
  // 홈은 정확히 같을 때만, 나머지는 하위 주소(/news/글)까지 같은 메뉴로 본다.
  const isCurrent =
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <AppLink href={href} aria-current={isCurrent ? "page" : undefined} {...props}>
      {children}
      {marker && isCurrent && (
        // 페이지 전환 때 브라우저가 이 이름으로 이전 위치와 새 위치를 이어 준다(globals.css의 nav-marker).
        <span
          aria-hidden="true"
          className="absolute top-1.5 -right-[9px] size-[5px] bg-marker [view-transition-name:nav-marker]"
        />
      )}
    </AppLink>
  );
}
