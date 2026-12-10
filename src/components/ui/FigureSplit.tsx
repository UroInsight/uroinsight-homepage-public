import Image from "next/image";
import type { ImageContent } from "@/content/types";

type Props = {
  image: ImageContent;
  /** 오른쪽에 둘 글자(제목, 목록 등) */
  children: React.ReactNode;
};

/**
 * 왼쪽에 분석 영상을 띄우고 오른쪽에 글자를 두는 짜임. 홈의 의료영상 섹션과 솔루션의 핵심 기술이 같이 쓴다.
 * 컴퓨터(12칸 격자)에서 영상은 왼쪽 6칸, 글자는 8번째 칸부터 5칸이다.
 * 가운데 한 칸과 넓은 칸 사이(64px)를 비워, 영상은 왼쪽 끝에 글자는 오른쪽 끝에 붙고 둘 사이가 넉넉히 벌어진다.
 * 영상은 남색 그림자(shadow-float)로 띄운다. 휴대폰에서는 글자가 영상 아래로 내려간다.
 */
export default function FigureSplit({ image, children }: Props) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-x-16">
      {/* 컴퓨터에서는 6칸(최대 약 530px), 그보다 좁으면 화면 너비로 그려진다. */}
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1152px) 540px, (min-width: 1024px) 47vw, 100vw"
        quality={90}
        className="h-auto w-full rounded-card bg-black shadow-float lg:col-span-6"
      />

      <div className="lg:col-span-5 lg:col-start-8">{children}</div>
    </div>
  );
}
