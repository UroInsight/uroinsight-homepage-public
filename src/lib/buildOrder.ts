import type { CSSProperties } from "react";

/**
 * 한 번 재생되는 채우기 움직임(data-build)의 순서. globals.css의 "리포트 채우기"에서
 * --build-start 뒤로 --build-step 간격만큼 하나씩 늦게 시작한다. extra에는 요소별 CSS 값을 더 넣는다.
 */
export function buildOrder(n: number, extra?: Record<string, string>) {
  return { "--build-order": n, ...extra } as CSSProperties;
}
