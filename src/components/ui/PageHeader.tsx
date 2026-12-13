import { getImageProps } from "next/image";
import type { SectionId } from "@/content/routes";
import type { BackgroundImage, PageHeaderContent } from "@/content/types";
import { pageHeaderImage } from "@/content/ui";
import { cn } from "@/lib/cn";
import Container from "./Container";

/** 세로로 긴 화면. 이 화면에는 3:4로 잘라 둔 이미지(BackgroundImage.portrait)를 보낸다. */
const PORTRAIT_SCREEN = "(max-aspect-ratio: 3/4)";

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
  /** 뒤에 까는 이미지. 넣지 않으면 모든 페이지가 같이 쓰는 이미지(pageHeaderImage)를 깐다. */
  backgroundImage?: BackgroundImage;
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
  title,
  description,
  backgroundImage = pageHeaderImage,
  children,
}: Props) {
  const style = sizes[size];

  // 첫 화면에 바로 보이는 이미지라 먼저 불러온다. 다른 페이지들은 같은 이미지와 크기 설정을 써서 한 번 받은 이미지를 다시 쓴다.
  // 이미지는 화면 높이에 맞춰 그리므로, 화면이 16:9보다 세로로 길면 화면보다 넓게 커진다. 그 너비를 sizes로 알려줘야 흐려지지 않는다.
  // 원본(16:9)은 화면 높이 × 16/9, 세로 화면용 조각(3:4)은 화면 높이 × 3/4 너비로 그려진다.
  const common = { alt: "", fill: true, loading: "eager", fetchPriority: "high" } as const;
  const { srcSet: portraitSrcSet } = getImageProps({
    ...common,
    src: backgroundImage.portrait,
    sizes: "75vh",
  }).props;
  const { props: wide } = getImageProps({
    ...common,
    src: backgroundImage.src,
    sizes: "(max-aspect-ratio: 16/9) 178vh, 100vw",
    // 가로는 70% 지점(사람과 장비가 있는 오른쪽), 세로는 25% 지점을 기준으로 잘라 보인다.
    className: "object-cover object-[70%_25%]",
  });

  return (
    <section id={id} className="relative isolate overflow-hidden bg-hero text-on-dark">
      <div className="absolute inset-x-0 top-0 -z-10 h-svh">
        <picture>
          <source media={PORTRAIT_SCREEN} srcSet={portraitSrcSet} sizes="75vh" />
          {/* 화면 모양에 따라 다른 이미지를 고르려면 <picture> 안의 <img>여야 해서 next/image 대신 getImageProps 값을 쓴다. */}
          <img {...wide} alt="" />
        </picture>
        {/* 글자가 잘 읽히도록 덮는 막. 휴대폰은 전체를 고르게, 컴퓨터는 글자가 있는 왼쪽만 짙게 덮는다. */}
        <div className="absolute inset-0 bg-hero/55 md:bg-transparent md:bg-linear-to-r md:from-hero md:via-hero/60 md:to-transparent" />
      </div>

      <Container className={cn("flex flex-col", style.box)}>
        <div data-page-title>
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
