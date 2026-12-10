"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CareFlowContent } from "@/content/types";
import { readTime } from "@/lib/readTime";

type Props = {
  steps: CareFlowContent["steps"];
};

/**
 * 진료 흐름 단계. 화면에 들어오면 1번에서 잠시 머문 뒤 선이 다음 원까지 채워지고,
 * 선이 원에 닿으면 원에 색이 들고 그 단계 글이 조금 커진다. 마지막 단계에서 멈춘다.
 * 컴퓨터에서는 단계가 가로로, 휴대폰에서는 세로로 놓이고 선도 그 방향으로 채워진다.
 *
 * 어느 단계까지 왔는지는 React 상태(step)로만 바꾸고, 움직임은 CSS 전환이 맡는다.
 * 원과 글은 선이 다 채워진 뒤에 바뀌도록 선이 채워지는 시간만큼 늦게 시작한다.
 * 시간은 globals.css의 "진료 흐름"에서 정한다. 움직임 줄이기를 켜면 처음부터 마지막 단계를 보여 준다.
 */
export default function CareFlowSteps({ steps }: Props) {
  const [step, setStep] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const last = steps.length - 1;

  // 다른 페이지로 가면 이 페이지는 지워지지 않고 숨겨진 채 상태가 남는다(Next.js cacheComponents).
  // 숨겨질 때 1번으로 되돌려 두어, 다시 들어오면 처음부터 다시 돈다. 화면에 그려지기 전에 되돌리도록 useLayoutEffect를 쓴다.
  useLayoutEffect(() => () => setStep(0), []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const timers: number[] = [];

    const advance = (next: number) => {
      setStep(next);
      if (next < last) {
        const wait = readTime("--flow-line-move") + readTime("--flow-hold");
        timers.push(window.setTimeout(() => advance(next + 1), wait));
      }
    };

    // 흐름이 반쯤 보이면 시작한다. 이 페이지에 머무는 동안은 한 번만 돈다.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          advance(last);
          return;
        }
        timers.push(window.setTimeout(() => advance(1), readTime("--flow-hold")));
      },
      { threshold: 0.5 },
    );
    seen.observe(list);

    return () => {
      seen.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [last]);

  return (
    <ol ref={listRef} className="grid gap-10 md:grid-cols-3 md:gap-0">
      {steps.map((item, index) => {
        const state = index < step ? "done" : index === step ? "current" : "next";
        return (
          <li
            key={item.stage}
            data-state={state}
            className="group relative pl-14 md:px-4 md:text-center"
          >
            {index < last && <Connector filled={index < step} />}

            <span
              aria-hidden
              className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border-2 border-figure-accent bg-white text-small font-bold text-figure transition-colors delay-(--flow-line-move) duration-(--flow-focus) group-data-[state=current]:bg-figure-accent group-data-[state=current]:text-white group-data-[state=done]:bg-figure-accent group-data-[state=done]:text-white motion-reduce:transition-none md:static md:mx-auto"
            >
              {index + 1}
            </span>

            <div className="origin-top-left pt-2 transition-[scale,opacity] delay-(--flow-line-move) duration-(--flow-focus) ease-(--ease-enter) group-data-[state=current]:scale-(--flow-focus-scale) group-data-[state=next]:opacity-45 motion-reduce:transition-none md:origin-top md:pt-5">
              <p className="text-small font-semibold text-figure-accent">{item.stage}</p>
              <h3 className="mt-1 text-title-3">{item.title}</h3>
              <p className="mt-2 text-caption md:mx-auto md:max-w-72">{item.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * 이 단계의 원에서 다음 단계의 원까지 잇는 선. 회색 선 위에 파란 선이 채워진다.
 * 휴대폰: 원 아래에서 다음 원 위까지 세로로(목록 간격 gap-10만큼 아래로 뻗는다).
 * 컴퓨터: 칸 가운데의 원 오른쪽에서 다음 칸 원의 왼쪽까지 가로로(원 지름 40px만큼 뺀다).
 */
function Connector({ filled }: { filled: boolean }) {
  return (
    <span
      aria-hidden
      className="absolute top-10 -bottom-10 left-[19px] w-0.5 bg-line md:top-[19px] md:bottom-auto md:left-[calc(50%+20px)] md:h-0.5 md:w-[calc(100%-40px)]"
    >
      <span
        data-filled={filled}
        className="block size-full origin-top scale-y-0 bg-figure-accent transition-[scale] duration-(--flow-line-move) ease-(--ease-flow-line) data-[filled=true]:scale-100 motion-reduce:transition-none md:origin-left md:scale-x-0 md:scale-y-100 md:data-[filled=true]:scale-100"
      />
    </span>
  );
}
