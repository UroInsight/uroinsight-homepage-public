import Image from "next/image";
import type { SectionId } from "@/content/routes";
import type { PageHeaderContent } from "@/content/types";
import { pageHeaderImage } from "@/content/ui";
import { cn } from "@/lib/cn";
import Container from "./Container";

const sizes = {
  // 홈: 헤더 아래 화면 전체를 채우고, 글자는 세로 가운데에 둔다.
  full: {
    box: "min-h-[calc(100svh-var(--header-height))] justify-center py-section",
    title: "text-display",
    description: "mt-6",
  },
  // 다른 페이지: 화면의 일부만 채우고, 글자는 아래쪽에 둔다.
  page: {
    box: "min-h-[clamp(18rem,42vh,26rem)] justify-end pt-12 pb-14",
    title: "text-page-title",
    description: "mt-4",
  },
};

type Props = PageHeaderContent & {
  id?: SectionId;
  size?: keyof typeof sizes;
  /** 제목 위 작은 글자(홈의 회사 이름) */
  eyebrow?: string;
  /** 뒤에 까는 이미지. 넣지 않으면 모든 페이지가 같이 쓰는 이미지(pageHeaderImage)를 깐다. */
  backgroundImage?: string;
  /** 제목 아래에 두는 버튼 등. 페이지를 옮길 때 움직이지 않는다. */
  children?: React.ReactNode;
};

/**
 * 모든 페이지 맨 위의 제목 영역. 홈은 자기 이미지를, 다른 페이지는 같은 이미지를 깐다.
 * 이미지는 영역 높이와 상관없이 항상 "화면 높이"에 맞춰 같은 자리에 그려지고, 영역은 그 위쪽만 보여 준다.
 * 그래서 다른 페이지끼리 옮겨도 이미지는 그대로 있고, 제목 글자만 떠오르며 바뀐다(data-page-title, globals.css의 "페이지 전환").
 */
export default function PageHeader({
  id,
  size = "page",
  eyebrow,
  title,
  description,
  backgroundImage = pageHeaderImage,
  children,
}: Props) {
  const style = sizes[size];

  return (
    <section id={id} className="relative isolate overflow-hidden bg-hero text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-svh">
        {/* 첫 화면에 바로 보이는 이미지라 먼저 불러온다. 다른 페이지들은 같은 이미지와 크기 설정을 써서 한 번 받은 이미지를 다시 쓴다.
            화면이 16:9보다 세로로 길면(모바일) 이미지가 높이에 맞춰 화면보다 넓게 커지므로,
            그 너비(화면 높이 × 16/9)를 sizes로 알려줘야 흐려지지 않는다. */}
        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[70%_25%]"
        />
        {/* 글자가 잘 읽히도록 덮는 막. 휴대폰은 전체를 고르게, 컴퓨터는 글자가 있는 왼쪽만 짙게 덮는다. */}
        <div className="absolute inset-0 bg-hero/55 md:bg-transparent md:bg-linear-to-r md:from-hero md:via-hero/60 md:to-transparent" />
      </div>

      <Container className={cn("flex flex-col", style.box)}>
        <div data-page-title>
          {eyebrow && <p className="mb-4 font-semibold text-hero-accent">{eyebrow}</p>}
          <h1 className={cn("whitespace-pre-line", style.title)}>{title}</h1>
          {description && (
            <p
              className={cn(
                "max-w-xl text-lead whitespace-pre-line text-on-dark-muted",
                style.description,
              )}
            >
              {description}
            </p>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}
