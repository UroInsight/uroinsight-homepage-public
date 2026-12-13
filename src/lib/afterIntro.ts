/** 홈 첫 화면 인트로의 id. HeroIntro.tsx와 함께 쓴다. */
export const HERO_INTRO_ID = "hero-intro";

/** 인트로가 아직 화면을 덮고 있는지. 스크립트가 걷어 냈거나(hidden), 안전장치 CSS가 숨겼으면 덮고 있지 않다. */
function isCovering(intro: HTMLElement) {
  if (intro.hidden) return false;
  const style = getComputedStyle(intro);
  return style.display !== "none" && style.visibility !== "hidden";
}

/**
 * 홈 첫 화면 인트로가 화면을 덮고 있으면 걷힐 때까지 기다렸다가 run을 한 번 부른다. 인트로가 없으면 바로 부른다.
 * 새로 고침하면 브라우저가 보던 스크롤 위치를 되살려 아래 섹션이 잠깐 화면에 들어오고, 곧 인트로가 맨 위로 되돌린다.
 * 그 사이 인트로 뒤에서 글자와 움직임이 먼저 재생돼 버리지 않도록, 화면을 지켜보기 시작하는 곳에서 이 함수를 먼저 거친다.
 * 기다리기를 멈추는 함수를 돌려준다(useEffect 정리용).
 */
export function afterIntro(run: () => void): () => void {
  const intro = document.getElementById(HERO_INTRO_ID);
  if (!intro || !isCovering(intro)) {
    run();
    return () => {};
  }

  const check = () => {
    if (isCovering(intro)) return;
    stop();
    run();
  };
  const stop = () => {
    observer.disconnect();
    intro.removeEventListener("animationend", check);
  };
  // 스크립트가 인트로를 끝내면 hidden이 붙는다. 안전장치 CSS가 걷어 낼 때는 애니메이션이 끝나는 것으로 안다.
  const observer = new MutationObserver(check);
  observer.observe(intro, { attributes: true, attributeFilter: ["hidden"] });
  intro.addEventListener("animationend", check);
  return stop;
}
