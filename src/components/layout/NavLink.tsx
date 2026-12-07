"use client";

import { usePathname } from "next/navigation";
import AppLink from "@/components/ui/AppLink";

type Props = React.ComponentProps<typeof AppLink>;

/**
 * 지금 보고 있는 페이지의 메뉴에 aria-current="page"를 붙인다.
 * 모양은 부르는 쪽에서 `aria-[current=page]:` 클래스로 정한다.
 */
export default function NavLink({ href, ...props }: Props) {
  const pathname = usePathname();
  // 홈은 정확히 같을 때만, 나머지는 하위 주소(/news/글)까지 같은 메뉴로 본다.
  const isCurrent =
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return <AppLink href={href} aria-current={isCurrent ? "page" : undefined} {...props} />;
}
