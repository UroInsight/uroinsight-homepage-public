import Image from "next/image";
import AppLink from "@/components/ui/AppLink";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { company } from "@/content/company";
import { contactLink, navItems, routes } from "@/content/routes";
import { uiText } from "@/content/ui";
import MobileMenu from "./MobileMenu";
import NavLink from "./NavLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <AppLink
          href={routes.home.path}
          className="flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          {/* 바로 옆에 회사명이 있으므로 alt는 비워 스크린리더가 중복으로 읽지 않게 한다. */}
          <Image
            src={company.logo}
            alt=""
            width={18}
            height={19}
            loading="eager"
            className="translate-y-0.1"
          />
          {company.nameEn}
        </AppLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              // 현재 페이지 메뉴 아래에 밑줄이 왼쪽에서 오른쪽으로 그어진다. 동작 줄이기 설정이면 바로 나타난다.
              className="relative py-1 text-sm font-medium text-caption transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out hover:text-body aria-[current=page]:text-body aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none"
            >
              {item.label}
            </NavLink>
          ))}
          <ButtonLink {...contactLink} size="sm" />
        </nav>

        <MobileMenu
          items={[...navItems, contactLink]}
          openLabel={uiText.openMenu}
          closeLabel={uiText.closeMenu}
        />
      </Container>
    </header>
  );
}
