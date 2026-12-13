import { buildOrder } from "@/lib/buildOrder";
import { cn } from "@/lib/cn";

/**
 * 종합 리포트 한 장을 글자 없이 색과 도형으로만 그린 그림.
 * 실제 리포트의 짜임(위 띠, 받는 사람 정보, 요약, 핵심 지표 게이지 3개, 해석 안내, 권고, 확인 칸, 아래 띠)을 따르되,
 * 이름, 기관, 수치 같은 글은 넣지 않고 회색과 남색 막대로 자리만 보여 준다.
 * 색은 globals.css의 도식 색(figure, figure-accent, figure-good/watch/alert)을 쓴다.
 * 좌표는 300 × 420(세로로 긴 A4 비율) 안에서 잡는다.
 * 화면에 들어오면 위에서부터 차례로 채워진다. 요소마다 data-build(움직임 종류)와 buildOrder(몇 번째인지)를 붙이고,
 * 시간과 움직임은 globals.css의 "리포트 채우기"에서, 재생은 감싼 PlayOnView가 맡는다.
 */

export default function ReportSketch({ label, className }: { label: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 300 420"
      role="img"
      aria-label={label}
      className={cn("block h-auto w-full", className)}
    >
      <defs>
        <linearGradient id="report-sketch-head" x1="0" x2="1">
          <stop offset="0" className="[stop-color:var(--color-figure)]" />
          <stop offset="1" className="[stop-color:var(--color-figure-accent)]" />
        </linearGradient>
      </defs>

      <rect width="300" height="420" className="fill-white" />

      {/* 위 띠: 로고 자리와 기관 자리. 왼쪽부터 펼쳐진다. */}
      <g data-build="wipe" style={buildOrder(0)}>
        <rect width="300" height="32" fill="url(#report-sketch-head)" />
        <rect x="14" y="10" width="12" height="12" rx="2" className="fill-white" />
        <Bar x={30} y={13} w={34} h={6} className="fill-white" />
        <Bar x={236} y={13} w={50} h={6} className="fill-white/60" />
      </g>

      {/* 리포트 제목 */}
      <g data-build="rise" style={buildOrder(1)}>
        <Bar x={105} y={44} w={90} h={8} className="fill-figure" />
      </g>

      {/* 받는 사람 정보 한 줄 */}
      <g data-build="rise" style={buildOrder(2)}>
        <Panel y={60} h={20} />
        {[24, 92, 160, 228].map((x) => (
          <g key={x}>
            <circle cx={x + 3} cy={70} r={2.5} className="fill-figure-accent/50" />
            <Bar x={x + 9} y={68} w={40} h={4} className="fill-line-strong/15" />
          </g>
        ))}
      </g>

      {/* 요약: 왼쪽 상태별 개수, 오른쪽 요약 문장 */}
      <g data-build="rise" style={buildOrder(3)}>
        <Panel y={88} h={46} />
        <Bar x={24} y={97} w={44} h={5} className="fill-figure" />
        {[
          ["fill-figure-good", 28],
          ["fill-figure-watch", 48],
          ["fill-figure-alert", 68],
        ].map(([fill, cx]) => (
          <g key={cx}>
            <circle cx={cx as number} cy={111} r={3} className={fill as string} />
            <Bar x={(cx as number) - 3} y={118} w={6} h={7} className="fill-figure" />
          </g>
        ))}
        <line x1="100" y1="96" x2="100" y2="126" className="stroke-line" />
        <Bar x={112} y={97} w={70} h={5} className="fill-figure" />
        <Bar x={112} y={109} w={160} h={4} className="fill-line-strong/15" />
        <Bar x={112} y={118} w={128} h={4} className="fill-line-strong/15" />
      </g>

      {/* 핵심 지표 제목 */}
      <g data-build="rise" style={buildOrder(4)}>
        <rect
          x="14.5"
          y="146.5"
          width="9"
          height="9"
          rx="2"
          fill="none"
          className="stroke-figure"
        />
        <Bar x={28} y={148} w={56} h={6} className="fill-figure" />
      </g>

      {/* 핵심 지표 게이지 3개. 가운데만 정상, 양옆은 관심. 왼쪽 카드부터 하나씩 채워진다. */}
      <GaugeCard x={14} status="watch" needle={118} start={5} />
      <GaugeCard x={108} status="good" needle={28} start={6} />
      <GaugeCard x={202} status="watch" needle={104} start={7} />

      {/* 결과 해석 안내 */}
      <g data-build="rise" style={buildOrder(11)}>
        <Panel y={264} h={66} fill="fill-white" />
        <Bar x={24} y={272} w={56} h={5} className="fill-figure" />
        <Bar x={24} y={286} w={18} h={4} className="fill-figure/70" />
        {[
          ["fill-figure-good", 56],
          ["fill-figure-watch", 100],
          ["fill-figure-alert", 144],
        ].map(([fill, x]) => (
          <g key={x}>
            <circle cx={x as number} cy={288} r={2.5} className={fill as string} />
            <Bar x={(x as number) + 6} y={286} w={28} h={4} className="fill-line-strong/15" />
          </g>
        ))}
        {[
          [298, 180],
          [310, 210],
          [322, 150],
        ].map(([y, w]) => (
          <g key={y}>
            <Bar x={24} y={y} w={18} h={4} className="fill-figure/70" />
            <Bar x={54} y={y} w={w} h={4} className="fill-line-strong/15" />
          </g>
        ))}
      </g>

      {/* 권고 진료과 */}
      <g data-build="rise" style={buildOrder(12)}>
        <rect x="14" y="338" width="272" height="16" rx="3" className="fill-figure-alert/10" />
        <Bar x={22} y={344} w={26} h={4} className="fill-figure-alert" />
        <circle cx="62" cy="346" r="3" fill="none" className="stroke-figure-alert" />
        <Bar x={70} y={344} w={74} h={4} className="fill-line-strong/15" />
      </g>

      {/* 확인 칸 3개 */}
      <g data-build="rise" style={buildOrder(13)}>
        <Panel y={362} h={34} />
        <line x1="105" y1="368" x2="105" y2="390" className="stroke-line" />
        <line x1="195" y1="368" x2="195" y2="390" className="stroke-line" />
        {[59, 150, 241].map((cx) => (
          <g key={cx}>
            <Bar x={cx - 13} y={370} w={26} h={4} className="fill-figure/70" />
            <Bar x={cx - 15} y={382} w={30} h={4} className="fill-line-strong/15" />
          </g>
        ))}
      </g>

      {/* 아래 띠 */}
      <rect
        data-build="wipe"
        style={buildOrder(14)}
        y="406"
        width="300"
        height="14"
        className="fill-figure"
      />
    </svg>
  );
}

/** 글 한 줄 자리를 나타내는 둥근 막대 */
function Bar({
  x,
  y,
  w,
  h,
  className,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  className: string;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} className={className} />;
}

/** 옅은 바탕과 테두리를 가진 칸(전체 너비) */
function Panel({ y, h, fill = "fill-surface" }: { y: number; h: number; fill?: string }) {
  return (
    <rect
      x="14.5"
      y={y + 0.5}
      width="271"
      height={h - 1}
      rx="4"
      className={cn(fill, "stroke-line")}
    />
  );
}

const STATUS_FILL = {
  good: "fill-figure-good",
  watch: "fill-figure-watch",
  alert: "fill-figure-alert",
} as const;

const STATUS_STROKE = {
  good: "stroke-figure-good",
  watch: "stroke-figure-watch",
  alert: "stroke-figure-alert",
} as const;

type Status = keyof typeof STATUS_FILL;

/** 각도(왼쪽 180도 ~ 오른쪽 0도)에 있는 반원 위의 점 */
function point(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return `${(cx + r * Math.cos(rad)).toFixed(2)} ${(cy - r * Math.sin(rad)).toFixed(2)}`;
}

/** 반원 위의 한 구간(from도에서 to도까지, 왼쪽에서 오른쪽으로) */
function arc(cx: number, cy: number, r: number, from: number, to: number) {
  return `M ${point(cx, cy, r, from)} A ${r} ${r} 0 0 1 ${point(cx, cy, r, to)}`;
}

/**
 * 핵심 지표 카드 하나. 위에 아이콘 자리와 이름 자리, 가운데 반원 게이지(주의, 관심, 정상 세 구간)와 바늘,
 * 게이지 가운데 상태 표시, 아래에 순위와 수치 자리.
 * 카드 테두리와 상태 표시는 상태 색을 따른다. needle은 바늘 각도(180 = 왼쪽 끝, 0 = 오른쪽 끝).
 * start번째에 카드가 떠오르고, 다음 차례에 게이지 선이 그어지고, 그 뒤 바늘이 왼쪽 끝에서 돌아와 멈춘다.
 * 상태 표시 색은 세 카드의 바늘이 모두 움직이기 시작한 뒤에 들어온다.
 */
function GaugeCard({
  x,
  status,
  needle,
  start,
}: {
  x: number;
  status: Status;
  needle: number;
  start: number;
}) {
  const cx = x + 42;
  const cy = 226;
  const r = 26;
  /** 바늘이 도는 중심(상태 표시 위 가운데) */
  const pivotY = cy - 6;

  return (
    <g data-build="rise" style={buildOrder(start)}>
      <rect
        x={x + 0.5}
        y={162.5}
        width={83}
        height={91}
        rx={5}
        className={cn("fill-white", STATUS_STROKE[status])}
      />
      <circle
        cx={x + 14}
        cy={177}
        r={7}
        fill="none"
        className={cn(STATUS_STROKE[status], "opacity-60")}
      />
      <Bar x={x + 40} y={174} w={36} h={5} className="fill-figure" />

      <path
        d={arc(cx, cy, r, 180, 124)}
        fill="none"
        strokeWidth={6}
        strokeLinecap="round"
        pathLength={1}
        data-build="draw"
        style={buildOrder(start + 1)}
        className="stroke-figure-alert"
      />
      <path
        d={arc(cx, cy, r, 116, 64)}
        fill="none"
        strokeWidth={6}
        strokeLinecap="round"
        pathLength={1}
        data-build="draw"
        style={buildOrder(start + 1)}
        className="stroke-figure-watch"
      />
      <path
        d={arc(cx, cy, r, 56, 0)}
        fill="none"
        strokeWidth={6}
        strokeLinecap="round"
        pathLength={1}
        data-build="draw"
        style={buildOrder(start + 1)}
        className="stroke-figure-good"
      />
      <path
        d={`M ${cx} ${pivotY} L ${point(cx, pivotY, r - 8, needle)}`}
        strokeWidth={2}
        strokeLinecap="round"
        className="stroke-figure"
        data-build="needle"
        style={{
          ...buildOrder(start + 3, { "--needle-from": `${needle - 180}deg` }),
          transformOrigin: `${cx}px ${pivotY}px`,
        }}
      />
      <rect
        x={cx - 13}
        y={pivotY}
        width={26}
        height={12}
        rx={3}
        className={STATUS_FILL[status]}
        data-build="fade"
        style={buildOrder(start + 10)}
      />

      <Bar x={x + 8} y={240} w={22} h={7} className="fill-figure" />
      <Bar x={x + 52} y={241} w={24} h={5} className="fill-line-strong/15" />
    </g>
  );
}
