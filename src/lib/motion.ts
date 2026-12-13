/** 방문자가 기기에서 움직임 줄이기를 켰는지 묻는 미디어 조건. CSS의 @media와 같은 글이다. */
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** 지금 움직임 줄이기가 켜져 있는지. 브라우저에서만 부른다. */
export function prefersReducedMotion() {
  return matchMedia(REDUCED_MOTION).matches;
}
