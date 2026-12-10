import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { ctReadout } from "@/content/home";
import { sectionIds } from "@/content/routes";

/**
 * 홈: 검진 CT 한 장에서 여러 정보를 잰다는 것을 보여 주는 섹션.
 * 왼쪽은 복부 CT 단면 도식, 오른쪽은 제목과 AI가 재는 것 목록이다.
 */
export default function CtReadout() {
  return (
    <Section id={sectionIds.ctReadout}>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <figure className="rounded-card border border-line bg-surface p-4 lg:col-span-7">
          <CtSliceFigure />
          <figcaption className="mt-2 text-right text-label text-caption">
            {ctReadout.caption}
          </figcaption>
        </figure>

        <div className="lg:col-span-5">
          <SectionHeading {...ctReadout.heading} />
          <ul className="mt-8 border-t border-line-strong">
            {ctReadout.items.map((item) => (
              <li data-reveal key={item} className="border-b border-line py-4 font-bold">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/**
 * 복부 CT 단면 도식. 실제 영상이 아니라 구조를 단순하게 그린 그림이다.
 * 좌표는 viewBox(640 × 440) 기준이다. 휴대폰처럼 좁은 화면에서는 그림이 작아지므로 이름표 글자를 키운다.
 */
function CtSliceFigure() {
  const { labels } = ctReadout;
  const label = "fill-body text-[15px] font-semibold max-sm:text-[24px]";
  const halo = "[paint-order:stroke] stroke-surface stroke-[4px] max-sm:stroke-[6px]";

  return (
    <svg
      viewBox="0 0 640 440"
      role="img"
      aria-label={ctReadout.figureLabel}
      className="block h-auto w-full"
    >
      <defs>
        {/* 내장지방을 나타내는 점무늬 */}
        <pattern id="ct-fat-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" className="fill-figure-accent/45" />
        </pattern>
      </defs>

      {/* 몸 바깥, 피하지방, 배 근육 */}
      <ellipse cx="270" cy="220" rx="230" ry="160" className="fill-white stroke-line stroke-2" />
      <ellipse
        cx="270"
        cy="222"
        rx="206"
        ry="138"
        className="fill-surface stroke-figure-faint stroke-[9px]"
      />

      {/* 내장지방과 장 */}
      <path
        d="M140 170 C170 110 370 110 400 170 C420 210 380 240 270 236 C160 240 120 210 140 170Z"
        fill="url(#ct-fat-dots)"
      />
      <g className="fill-white stroke-line stroke-2">
        <circle cx="200" cy="160" r="22" />
        <circle cx="250" cy="140" r="18" />
        <circle cx="310" cy="142" r="20" />
        <circle cx="352" cy="168" r="18" />
      </g>

      {/* 콩팥 */}
      <g className="fill-figure-fill stroke-figure stroke-2">
        <path d="M152 262 c-14 -30 10 -62 34 -50 c14 8 8 22 2 30 c-6 10 4 26 -6 36 c-12 10 -24 0 -30 -16Z" />
        <path d="M388 262 c14 -30 -10 -62 -34 -50 c-14 8 -8 22 -2 30 c6 10 -4 26 6 36 c12 10 24 0 30 -16Z" />
      </g>

      {/* 등 근육과 허리 근육 */}
      <g className="fill-figure-fill stroke-figure stroke-2">
        <ellipse cx="200" cy="320" rx="46" ry="30" />
        <ellipse cx="340" cy="320" rx="46" ry="30" />
        <ellipse cx="226" cy="272" rx="20" ry="28" />
        <ellipse cx="314" cy="272" rx="20" ry="28" />
      </g>

      {/* 척추 */}
      <circle cx="270" cy="282" r="30" className="fill-white stroke-figure stroke-[3px]" />
      <circle cx="270" cy="282" r="18" className="fill-surface stroke-figure-faint stroke-2" />
      <path d="M262 312 L270 352 L278 312Z" className="fill-white stroke-figure stroke-2" />

      {/* 대동맥과 석회화 */}
      <circle cx="244" cy="238" r="14" className="fill-white stroke-figure stroke-2" />
      <path
        d="M234 230 A14 14 0 0 1 252 226"
        className="fill-none stroke-figure-accent stroke-[5px]"
        strokeLinecap="round"
      />

      {/* 골반 단면(작게): 방광, 전립선, 직장 */}
      <g transform="translate(470 300)">
        <rect width="160" height="128" rx="10" className="fill-white stroke-line stroke-2" />
        <ellipse
          cx="80"
          cy="64"
          rx="64"
          ry="44"
          className="fill-surface stroke-figure-faint stroke-[5px]"
        />
        <ellipse cx="80" cy="50" rx="22" ry="14" className="fill-white stroke-line stroke-2" />
        <circle cx="80" cy="74" r="13" className="fill-figure-accent stroke-figure stroke-2" />
        <circle cx="80" cy="96" r="8" className="fill-white stroke-line stroke-2" />
      </g>

      {/* 이름표와 이름표를 잇는 선 */}
      <g className="fill-none stroke-caption stroke-[1.2px]">
        <path d="M92 64 L124 64 L192 182" />
        <path d="M132 196 L180 196 L232 234" />
        <path d="M356 300 L440 228 L484 228" />
        <path d="M270 314 L270 404 L298 404" />
      </g>
      <g className={`${label} ${halo}`}>
        <text x="20" y="69">
          {labels.visceralFat}
        </text>
        <text x="20" y="201">
          {labels.aorticCalcification}
        </text>
        <text x="490" y="233">
          {labels.muscle}
        </text>
        <text x="304" y="409">
          {labels.boneDensity}
        </text>
        <text x="470" y="290">
          {labels.prostate}
        </text>
        <text x="526" y="290" className="fill-caption text-[13px] font-medium max-sm:hidden">
          {labels.pelvisSlice}
        </text>
      </g>
    </svg>
  );
}
