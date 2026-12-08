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
    // 화면 폭을 꽉 채우고, 배경은 뒤가 흐리게 비치는 흰색이다.
    // 흐림을 헤더 자체가 아닌 뒤 층(before)에 두어야 휴대폰 메뉴의 어두운 막(fixed)이 헤더 안에 갇히지 않고 화면 전체를 덮는다.
    <header className="sticky top-0 isolate z-50 border-b border-line/80 before:absolute before:inset-0 before:-z-10 before:bg-white/75 before:backdrop-blur-md">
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
              className="relative py-2 text-small font-medium text-caption transition-colors duration-200 after:absolute after:top-1.5 after:-right-[9px] after:size-[5px] after:origin-bottom-left after:scale-0 after:bg-marker after:transition-transform after:duration-200 after:ease-out hover:text-body aria-[current=page]:font-semibold aria-[current=page]:text-accent aria-[current=page]:after:scale-100 motion-reduce:after:transition-none"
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
