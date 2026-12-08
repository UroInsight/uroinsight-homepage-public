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
    // 화면 폭을 꽉 채우는 흰 막대다.
    // 흰 바탕을 헤더 자체가 아닌 뒤 층(before)에 두어야 휴대폰 메뉴의 어두운 막이 바탕 위가 아닌 아래에 깔린다.
    // 페이지 전환 때 헤더는 제자리에 있도록 따로 이름을 붙인다(globals.css의 site-header).
    <header className="sticky top-0 isolate z-50 border-b border-line [view-transition-name:site-header] before:absolute before:inset-0 before:-z-10 before:bg-white">
      <Container className="flex h-header items-center justify-between">
        <AppLink href={routes.home.path} className="flex items-center">
          {/* 로고 이미지에 회사 이름 글씨가 들어 있으므로 alt에 회사 이름을 넣는다.
              크기는 예전 로고(기호 + 글자)의 전체 폭에 맞췄다. */}
          <Image
            src={company.logoFull}
            alt={company.nameEn}
            width={112}
            height={22}
            loading="eager"
          />
        </AppLink>

        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              // 현재 페이지 메뉴는 남색으로 굵게 하고, 글자 오른쪽 위에 로고와 같은 파란 사각형을 붙인다.
              marker
              className="relative py-2 text-small font-medium text-caption transition-colors duration-200 hover:text-body aria-[current=page]:font-semibold aria-[current=page]:text-accent"
            >
              {item.label}
            </NavLink>
          ))}
          <ButtonLink {...contactLink} size="sm" className="ml-1" />
        </nav>

        <MobileMenu
          items={navItems}
          action={contactLink}
          openLabel={uiText.openMenu}
          closeLabel={uiText.closeMenu}
        />
      </Container>
    </header>
  );
}
