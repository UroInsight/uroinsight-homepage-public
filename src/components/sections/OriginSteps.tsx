"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { OriginContent } from "@/content/types";
import { afterIntro } from "@/lib/afterIntro";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion";
import { onArrive, onFullyInView } from "@/lib/onArrive";
import { readTime } from "@/lib/readTime";
import { revealNow } from "@/lib/reveal";

type Props = Pick<OriginContent, "items" | "labels">;

/**
 * 컴퓨터에서 한 줄의 칸 나눔: 문제 | 점과 선 | 해결 방법 = 5 : 3 : 6.
 * 칸 이름 줄과 문제 줄이 같은 칸을 쓰도록 한 곳에서 정한다.
 */
const ROW_GRID = "md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,6fr)]";

/**
 * 문제와 해결 방법 글 안의 줄바꿈(\n)은 줄 모양을 맞추는 것이라, 상자 폭이 더 늘지 않는 넓은 화면(xl)에서만 끊는다.
 * 글은 이 폭에서 두 줄, 길어서 어쩔 수 없을 때만 세 줄이 되게 끊어 둔다.
 * 그보다 좁은 화면에서는 상자가 좁아 정한 자리에서 끊으면 줄이 넘치므로, 상자 폭에 맞춰 자연스럽게 흐르게 둔다.
 * 이때 마지막 줄에 한 어절만 남지 않게 한다(text-pretty).
 */
const WIDE_LINE_BREAKS = "text-pretty xl:whitespace-pre-line";

/**
 * 불이 꺼질 때(off)의 전환. 다른 페이지로 갈 때 불을 끄는데, 금방 돌아와도 꺼지는 모습이 남지 않도록
 * 모든 요소가 늦춤 없이 함께, 켜질 때보다 짧게 꺼진다. 켜질 때는 요소마다 정한 시간과 늦춤을 따른다.
 */
const TURN_OFF =
  "group-data-[state=off]:delay-0 group-data-[state=off]:duration-(--flow-reset) group-data-[state=off]:ease-(--ease-exit) motion-reduce:transition-none";

/**
 * 홈 "세 가지 문제"의 줄들. 줄마다 왼쪽에 문제, 오른쪽에 유로인사이트의 해결 방법을 두고 점과 점선으로 잇는다.
 * 사용자가 스크롤해 이 목록까지 내려오면(onArrive) 위 줄부터 하나씩 불이 들어온다.
 * 줄마다 그 줄이 화면에 다 들어오고(onFullyInView) 그 줄의 글자가 다 떠오르면(revealNow) 바로 켠다.
 * 상자와 점은 처음부터 보이고, 글자만 화면에 들어올 때 떠오른다(data-reveal).
 * 다만 바로 앞 줄이 켜지고 --flow-gap만큼은 지난 뒤에 켜서, 한 화면에 세 줄이 함께 보여도 하나씩 이어진다.
 * 아직 보지 않은 줄은 기다리므로 글자보다 선이 먼저 지나가는 일이 없다.
 * 불이 들어오면 점에 색이 들고, 작은 점이 해결 방법 쪽으로 가며 뒤로 점선을 긋는다.
 * 해결 방법 상자는 처음부터 다 보이고, 선이 닿으면 테두리에 파란 그라데이션이 생기며 살짝 커졌다가 제 크기로 돌아온다.
 * 컴퓨터에서는 세 줄의 높이를 가장 긴 줄에 맞춰 상자 크기를 같게 한다.
 * 세 줄 모두 켜지면 그대로 멈춘다. 페이지에 들어올 때마다 한 번만 돈다. 다른 페이지에 갔다가 돌아오면 다시 한 번 돈다.
 * 휴대폰에서는 문제 아래에 해결 방법이 오고, 점선도 위에서 아래로 그어진다.
 *
 * 몇 줄까지 켜졌는지는 React 상태(lit)로만 바꾸고, 움직임은 CSS 전환과 애니메이션이 맡는다.
 * 불이 들어온 모습을 기본으로 두고, 아직 켜지지 않은 줄(off)만 꺼진 모습으로 바꾼다.
 * 시간은 globals.css의 "단계 불 켜기"에서 정한다. 움직임 줄이기를 켜면 모든 줄에 불이 들어온 채 움직이지 않는다.
 */
export default function OriginSteps({ items, labels }: Props) {
  // 위에서부터 몇 줄에 불이 들어왔는지
  const [lit, setLit] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  // 다른 페이지로 가면 이 페이지는 지워지지 않고 숨겨진 채 상태가 남는다(Next.js cacheComponents).
  // 숨겨질 때 불을 꺼 두어, 다시 들어오면 처음부터 다시 돈다. 화면에 그려지기 전에 되돌리도록 useLayoutEffect를 쓴다.
  // 다시 보일 때 아래 useEffect도 새로 실행되므로 한 번 더 돈다.
  useLayoutEffect(() => () => setLit(0), []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = [...list.children];
    const timers: number[] = [];
    const stops: (() => void)[] = [];
    // 페이지를 떠나 정리되면 기다리던 다음 줄을 켜지 않는다.
    let alive = true;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => timers.push(window.setTimeout(resolve, ms)));
    const once = (watch: (el: Element, run: () => void) => () => void, el: Element) =>
      new Promise<void>((resolve) => stops.push(watch(el, resolve)));

    // 목록에 도착하면 위 줄부터 켠다. 한 번 시작하면 화면에서 벗어나도 멈추지 않고,
    // 아직 보지 않은 줄 앞에서 기다렸다가 그 줄이 보이면 이어 간다. 움직임 줄이기를 켰으면 바로 모두 켠다.
    const run = async () => {
      // 새로 고침 직후 인트로가 화면을 덮고 있는 동안에는 시작하지 않는다.
      await new Promise<void>((resolve) => stops.push(afterIntro(resolve)));
      await once(onArrive, list);
      if (prefersReducedMotion()) {
        if (alive) setLit(rows.length);
        return;
      }
      let lastLit = -Infinity;
      for (const [index, row] of rows.entries()) {
        await once(onFullyInView, row);
        await Promise.all(Array.from(row.querySelectorAll("[data-reveal]"), revealNow));
        // 앞 줄이 켜지고 --flow-gap이 지나지 않았으면 그만큼 더 기다린다.
        await wait(Math.max(0, lastLit + readTime("--flow-gap") - performance.now()));
        if (!alive) return;
        setLit(index + 1);
        lastLit = performance.now();
      }
    };
    void run();

    return () => {
      alive = false;
      stops.forEach((stop) => stop());
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      {/* 칸 이름은 보기 위한 것이라 화면 읽기 프로그램은 건너뛰고, 줄마다 붙인 이름을 읽는다. */}
      <div
        aria-hidden
        className={cn("hidden pb-3 text-small font-semibold text-caption md:grid", ROW_GRID)}
      >
        <p>{labels.problem}</p>
        <p className="col-start-3">{labels.approach}</p>
      </div>

      <ol ref={listRef} className="grid gap-10 md:auto-rows-fr md:gap-5">
        {items.map((item, index) => {
          const state = index < lit ? "on" : "off";
          return (
            <li key={item.approach} data-state={state} className={cn("group grid", ROW_GRID)}>
              <div className="flex flex-col justify-center rounded-card border border-line p-card">
                <p data-reveal className={WIDE_LINE_BREAKS}>
                  <BoxLabel>{labels.problem}</BoxLabel>
                  {item.problem}
                </p>
              </div>

              <Signal />

              <div className="relative flex origin-top flex-col justify-center rounded-card border-2 border-line bg-white p-card shadow-highlight group-data-[state=on]:animate-flow-pulse motion-reduce:animate-none md:origin-left">
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -inset-0.5 rounded-card border-gradient transition-opacity delay-(--flow-line-move) duration-(--flow-focus) ease-(--ease-enter) group-data-[state=off]:opacity-0",
                    TURN_OFF,
                  )}
                />
                <p
                  data-reveal
                  className={cn("text-lead font-semibold text-accent", WIDE_LINE_BREAKS)}
                >
                  <BoxLabel>{labels.approach}</BoxLabel>
                  {item.approach}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

/**
 * 상자 안 칸 이름. 휴대폰에서는 위 칸 이름 줄이 없으므로 상자마다 작게 보여 주고,
 * 컴퓨터에서는 화면 읽기 프로그램에만 읽힌다.
 */
function BoxLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-1 block text-small font-semibold text-caption md:sr-only">{children}</span>
  );
}

/**
 * 문제에서 해결 방법으로 가는 점과 점선. 줄(li)의 data-state를 보고 불이 들어온다.
 * 점은 가운데 원과 옅은 테두리 원 두 겹이다. 점에 색이 드는 것과 함께, 같은 모양의 작은 점이 해결 방법 쪽으로 가며 선을 긋는다.
 * 꺼져 있을 때는 선이 없고, 파란 점선이 작은 점과 같은 시간, 같은 곡선으로 왼쪽(휴대폰은 위)부터 드러난다.
 * 그래서 작은 점이 늘 파란 선의 맨 앞에 있다. 다 그은 선은 움직이지 않는다.
 * 점은 문제 상자 테두리 위에 놓아 선이 문제에서 나오는 것처럼 보이게 하고, 선 끝은 해결 방법 상자에 닿는다.
 * 휴대폰: 문제 상자 아래 테두리에서 세로로, 상자 안쪽 글자 시작선 가까이에 둔다.
 * 컴퓨터: 문제 상자 오른쪽 테두리에서 가로로.
 */
function Signal() {
  return (
    <div
      aria-hidden
      className="relative -mt-3 ml-card flex w-6 flex-col items-center md:mt-0 md:-ml-3 md:w-auto md:flex-row"
    >
      <span className="relative grid size-6 shrink-0 place-items-center">
        <span
          className={cn(
            "absolute inset-0 rounded-full bg-figure-accent/20 transition-[scale,opacity] duration-(--flow-focus) ease-(--ease-enter) group-data-[state=off]:scale-50 group-data-[state=off]:opacity-0",
            TURN_OFF,
          )}
        />
        <span
          className={cn(
            "relative size-3 rounded-full bg-figure-accent transition-colors duration-(--flow-focus) ease-(--ease-enter) group-data-[state=off]:bg-caption",
            TURN_OFF,
          )}
        />
      </span>

      <span className="relative h-10 w-0.5 md:h-0.5 md:w-auto md:flex-1">
        <span
          className={cn(
            "absolute inset-0 dash-y text-figure-accent transition-[clip-path] duration-(--flow-line-move) ease-(--ease-move) [clip-path:inset(0)] group-data-[state=off]:[clip-path:inset(0_0_100%_0)] md:dash-x md:group-data-[state=off]:[clip-path:inset(0_100%_0_0)]",
            TURN_OFF,
          )}
        />
        {/* 선을 긋는 작은 점. 선과 같은 길이의 틀 끝에 점을 두고, 틀을 선 시작에서 끝까지 옮긴다.
            꺼진 줄(off)에서는 숨겨 두어, 불이 들어올 때마다 처음부터 다시 간다. */}
        <span className="absolute inset-0 animate-signal-draw-y group-data-[state=off]:hidden motion-reduce:hidden md:animate-signal-draw-x">
          <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-figure-accent ring-4 ring-figure-accent/20 md:top-1/2 md:right-0 md:bottom-auto md:left-auto md:translate-x-1/2 md:-translate-y-1/2" />
        </span>
      </span>
    </div>
  );
}
