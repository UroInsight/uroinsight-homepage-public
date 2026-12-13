/**
 * 사용자가 스크롤해 target까지 내려오면 run을 한 번 부른다.
 * "내려왔다"는 target 윗부분이 화면 가운데까지 올라온 때다. 화면 아래쪽에 살짝 보일 때 시작하면
 * 사용자가 도착했을 때 움직임이 이미 지나가 있으므로, 화면 위쪽 절반만 지켜본다.
 * 지켜보기를 멈추는 함수를 돌려준다(useEffect 정리용).
 */
export function onArrive(target: Element, run: () => void) {
  return watchOnce(target, run, { rootMargin: "0px 0px -50% 0px" });
}

/**
 * target 전체가 화면 안에 들어오면 run을 한 번 부른다.
 * 화면보다 큰 target은 전체가 들어올 수 없으므로, 윗부분이 화면 가운데까지 오면(onArrive) 부른다.
 * 지켜보기를 멈추는 함수를 돌려준다.
 */
export function onFullyInView(target: Element, run: () => void) {
  let called = false;
  const once = () => {
    if (called) return;
    called = true;
    stops.forEach((stop) => stop());
    run();
  };
  const stops = [
    watchOnce(target, once, { threshold: 1 }, (entry) => entry.intersectionRatio >= 0.99),
    onArrive(target, once),
  ];
  return () => stops.forEach((stop) => stop());
}

function watchOnce(
  target: Element,
  run: () => void,
  options: IntersectionObserverInit,
  ready: (entry: IntersectionObserverEntry) => boolean = (entry) => entry.isIntersecting,
) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry || !ready(entry)) return;
    observer.disconnect();
    run();
  }, options);
  observer.observe(target);
  return () => observer.disconnect();
}
