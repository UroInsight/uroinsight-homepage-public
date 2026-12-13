/** globals.css의 "글자 나타나기"에 정한 애니메이션 이름 */
export const RISE = "rise-in";
export const REVEAL_FAILSAFE = "reveal-failsafe";

/** 글자에 걸린 CSS 애니메이션 중 이름이 같은 것을 찾는다. */
export function findAnimation(el: Element, name: string) {
  return el
    .getAnimations()
    .find((a): a is CSSAnimation => a instanceof CSSAnimation && a.animationName === name);
}

/**
 * data-reveal 글자가 다 나타날 때까지 기다린다. 다른 움직임을 글자 뒤에 이어 붙일 때 쓴다.
 * 아직 멈춰 있으면 바로 나타나게 하고, 이미 나타나는 중이면 끝날 때까지 기다린다.
 * 움직임 줄이기를 켜 애니메이션이 없거나, 페이지를 떠나 애니메이션이 취소돼도 그대로 끝난다.
 */
export function revealNow(el: Element): Promise<void> {
  const rise = findAnimation(el, RISE);
  if (!rise) return Promise.resolve();
  if (rise.playState === "paused") {
    findAnimation(el, REVEAL_FAILSAFE)?.cancel();
    rise.effect?.updateTiming({ delay: 0 });
    rise.play();
  }
  return rise.finished.then(
    () => undefined,
    () => undefined,
  );
}
