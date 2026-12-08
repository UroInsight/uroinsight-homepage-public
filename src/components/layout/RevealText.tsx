"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** globals.css의 "글자 나타나기"에 정한 애니메이션 이름 */
const RISE = "rise-in";
const FAILSAFE = "reveal-failsafe";

// 글자에 걸린 CSS 애니메이션 중 이름이 같은 것을 찾는다.
function findAnimation(el: Element, name: string) {
  return el
    .getAnimations()
    .find((a): a is CSSAnimation => a instanceof CSSAnimation && a.animationName === name);
}

// globals.css에 시간으로 등록한 값(예: 0.09s, 90ms)을 밀리초 숫자로 읽는다.
function readTime(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const number = parseFloat(value) || 0;
  return value.endsWith("ms") ? number : number * 1000;
}

/**
 * data-reveal을 붙인 글자가 화면에 들어오면 나타나게 한다. 사이트 전체에 하나만 둔다.
 * 함께 들어온 글자는 위에서부터 차례로 나타나고, 다른 페이지에서 넘어온 직후에는 맨 위 제목이 나온 다음에 시작한다.
 * 글자 태그의 속성은 바꾸지 않고 CSS에 멈춰 둔 애니메이션을 재생만 한다.
 * 그래서 React가 화면을 준비하는 도중에 실행돼도 서버 HTML과 어긋나지 않는다.
 * 시간과 간격은 globals.css의 "글자 나타나기"에서 정한다.
 */
export default function RevealText() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    // 처음 연 페이지에서는 제목이 움직이지 않으므로 기다리지 않는다.
    // (개발 모드에서 같은 주소로 두 번 실행돼도 처음 연 페이지로 본다.)
    let wait =
      lastPath.current !== null && lastPath.current !== pathname
        ? readTime("--reveal-after-title")
        : 0;
    lastPath.current = pathname;
    const step = readTime("--reveal-step");

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        entering.forEach((el, index) => {
          const rise = findAnimation(el, RISE);
          rise?.effect?.updateTiming({ delay: wait + index * step });
          rise?.play();
          viewObserver.unobserve(el);
        });
        if (entering.length > 0) wait = 0;
      },
      // 화면 아래 끝에 살짝 걸친 글자는 조금 더 올라온 뒤에 나타나게 한다.
      { rootMargin: "0px 0px -8% 0px" },
    );

    // 아직 멈춰 있는 글자만 지켜본다. 움직임 줄이기를 켠 브라우저에는 애니메이션이 없어 건너뛴다.
    const watch = (el: Element) => {
      if (findAnimation(el, RISE)?.playState !== "paused") return;
      findAnimation(el, FAILSAFE)?.cancel();
      viewObserver.observe(el);
    };
    const watchAll = (root: ParentNode) => root.querySelectorAll("[data-reveal]").forEach(watch);
    watchAll(document);

    // 탭 전환이나 슬라이드처럼 나중에 새로 그려지는 글자도 지켜본다.
    const domObserver = new MutationObserver((records) => {
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]")) watch(node);
          watchAll(node);
        }),
      );
    });
    domObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      viewObserver.disconnect();
      domObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
