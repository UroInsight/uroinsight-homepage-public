"use client";

import { useEffect, useRef } from "react";
import { afterIntro } from "@/lib/afterIntro";
import { onArrive } from "@/lib/onArrive";

/** globals.css의 "리포트 채우기"에 정한 안전장치 애니메이션인지. 이름이 failsafe로 끝난다. */
const isFailsafe = (a: CSSAnimation) => a.animationName.endsWith("failsafe");

type Props = {
  className?: string;
  /** 안쪽 움직임이 함께 쓰는 CSS 값(예: --build-scans) */
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/**
 * 안에 멈춰 둔 CSS 애니메이션(data-build)을 사용자가 스크롤해 이곳까지 내려오면(onArrive) 한 번만 재생한다.
 * 태그 속성은 바꾸지 않고 애니메이션을 재생만 하므로 서버 HTML과 어긋나지 않는다.
 * 움직임 줄이기를 켠 브라우저에는 멈춰 둔 애니메이션이 없어 아무것도 하지 않는다.
 * 다른 페이지에 갔다 돌아오면 브라우저가 애니메이션을 처음 상태로 되돌리고, 이 효과도 다시 실행돼 다시 지켜본다.
 */
export default function PlayOnView({ className, style, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const animations = root
      .getAnimations({ subtree: true })
      .filter((a): a is CSSAnimation => a instanceof CSSAnimation);
    const parts = animations.filter((a) => !isFailsafe(a) && a.playState === "paused");
    if (parts.length === 0) return;
    animations.filter(isFailsafe).forEach((a) => a.cancel());

    // 새로 고침 직후 인트로가 화면을 덮고 있는 동안에는 지켜보지 않는다.
    let stopArrive: (() => void) | undefined;
    const stopIntro = afterIntro(() => {
      stopArrive = onArrive(root, () => parts.forEach((a) => a.play()));
    });
    return () => {
      stopIntro();
      stopArrive?.();
    };
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
