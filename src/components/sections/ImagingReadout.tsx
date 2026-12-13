import Image from "next/image";
import PlayOnView from "@/components/ui/PlayOnView";
import Section from "@/components/ui/Section";
import { imagingReadout } from "@/content/home";
import { sectionIds } from "@/content/routes";
import type { ImageContent } from "@/content/types";
import { buildOrder } from "@/lib/buildOrder";
import { cn } from "@/lib/cn";
import ReportSketch from "./ReportSketch";

const { mri, ct, report } = imagingReadout;

/**
 * 리포트 뒤에 흩어 둘 영상. 이 순서대로 파란 띠가 훑는다.
 * className은 그림 판 안의 자리와 너비다. 휴대폰에서는 리포트 둘레로 조금씩만 보이고, 태블릿부터 넓게 펼친다.
 * 높이는 영상 비율을 따르므로 자리를 바꿀 때는 위아래로 겹치지 않는지 함께 본다.
 * 영상 수는 리포트 종이가 나타나는 때(마지막 영상 훑기가 끝나는 때)를 정한다(--build-scans, globals.css의 build-board).
 */
const SCANS: {
  image: ImageContent;
  sizes: string;
  className: string;
}[] = [
  {
    image: mri,
    sizes: "(min-width: 768px) 225px, 30vw",
    className: "top-[2%] left-[1%] w-[30%] md:top-[8%] md:left-[8%] md:w-[25%]",
  },
  {
    image: ct.axial,
    sizes: "(min-width: 768px) 190px, 28vw",
    className: "top-[66%] left-[3%] w-[28%] md:top-[58%] md:left-[14%] md:w-[21%]",
  },
  {
    image: ct.sagittal,
    sizes: "(min-width: 768px) 125px, 18vw",
    className: "top-[1%] left-[68%] w-[18%] md:top-[4%] md:left-[66%] md:w-[14%]",
  },
  {
    image: ct.coronal,
    sizes: "(min-width: 768px) 135px, 18vw",
    className: "top-[9%] left-[81%] w-[18%] md:top-[14%] md:left-[77%] md:w-[15%]",
  },
  {
    image: ct.render,
    sizes: "(min-width: 768px) 210px, 30vw",
    className: "top-[68%] left-[68%] w-[30%] md:top-[59%] md:left-[67%] md:w-[23%]",
  },
];

/**
 * 홈: 의료영상에서 AI가 여러 가지를 재고, 그 결과를 종합 리포트 한 장으로 모은다는 섹션.
 * 섹션 제목 아래 가운데에 종합 리포트 그림을 앞에 세우고, MRI 한 장과 CT 단면 네 장을 그 뒤에 흩어 둔다.
 * 사용자가 이곳까지 내려오면 파란 띠가 영상들을 차례로 훑고(AI가 영상을 읽는 모습), 다 훑으면 가운데에서 리포트 종이가 튀어나오듯 나타나
 * 위에서부터 채워진다.
 * 움직임은 한 번만 재생하고, 시간은 globals.css의 "리포트 채우기"에서 정한다.
 * 그림 판 비율은 리포트 높이에 맞춘다(태블릿부터 리포트 너비 40%, 그림 비율 300:420 → 판 25:14).
 */
export default function ImagingReadout() {
  return (
    <Section id={sectionIds.imagingReadout} heading={imagingReadout.heading}>
      <PlayOnView
        className="relative mx-auto aspect-square max-w-md build-board md:aspect-[25/14] md:max-w-4xl"
        style={{ "--build-scans": SCANS.length } as React.CSSProperties}
      >
        {SCANS.map((scan, i) => (
          <Scan key={scan.image.src} {...scan} order={i} />
        ))}

        {/* 리포트 종이는 영상 훑기가 다 끝나면(--build-pop-start) 나타나고, 안은 그 뒤(--build-report-start)부터 채워진다. */}
        <figure
          data-build="pop"
          className="absolute top-[15%] left-1/4 z-10 w-1/2 overflow-hidden rounded-card bg-white shadow-highlight [--build-start:var(--build-report-start)] md:top-0 md:left-[30%] md:w-[40%]"
        >
          <ReportSketch label={report.label} />
        </figure>
      </PlayOnView>
    </Section>
  );
}

/** 분석 영상 한 장. 위에 영상을 훑는 파란 띠를 겹쳐 두고, order번째에 위에서 아래로 한 번 지나가게 한다. */
function Scan({
  image,
  order,
  sizes,
  className,
}: {
  image: ImageContent;
  order: number;
  sizes: string;
  className: string;
}) {
  return (
    <div
      className={cn(
        "absolute overflow-hidden rounded-card bg-black shadow-float ring-2 ring-white",
        className,
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        quality={90}
        className="block h-auto w-full"
      />
      <span
        aria-hidden
        data-build="scan"
        style={buildOrder(order)}
        className="pointer-events-none absolute inset-x-0 top-0 h-1/3 border-b-2 border-figure-accent bg-linear-to-b from-transparent to-figure-accent/30 opacity-0"
      />
    </div>
  );
}
