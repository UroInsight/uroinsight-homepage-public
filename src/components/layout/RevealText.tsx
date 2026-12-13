"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { afterIntro } from "@/lib/afterIntro";
import { readTime } from "@/lib/readTime";
import { findAnimation, REVEAL_FAILSAFE, RISE } from "@/lib/reveal";

/**
 * data-reveal을 붙인 글자가 화면에 들어오면 나타나게 한다. 사이트 전체에 하나만 둔다.
 * 함께 들어온 글자는 위에서부터 차례로 나타나고, 페이지에 들어온 직후에는 맨 위 제목이 나온 다음에 시작한다.
 * 한 번 본 페이지에 다시 들어오면 브라우저가 CSS 애니메이션을 처음 상태로 되돌리므로, 주소가 바뀔 때마다 다시 지켜본다.
 * 글자 태그의 속성은 바꾸지 않고 CSS에 멈춰 둔 애니메이션을 재생만 한다.
 * 그래서 React가 화면을 준비하는 도중에 실행돼도 서버 HTML과 어긋나지 않는다.
 * 시간과 간격은 globals.css의 "글자 나타나기"에서 정한다.
 */
export default function RevealText() {
  const pathname = usePathname();

  useEffect(() => {
    // 처음 화면에 함께 들어온 글자는 맨 위 제목이 거의 다 나타난 뒤에 시작한다.
    let wait = readTime("--reveal-after-title");
    const step = readTime("--reveal-step");

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        entering.forEach((el, index) => {
          viewObserver.unobserve(el);
          // 다른 움직임이 먼저 나타나게 한 글자(revealNow)는 다시 재생하지 않는다.
          const rise = findAnimation(el, RISE);
          if (rise?.playState !== "paused") return;
          rise.effect?.updateTiming({ delay: wait + index * step });
          rise.play();
        });
        if (entering.length > 0) wait = 0;
      },
      // 화면 아래 끝에 살짝 걸친 글자는 조금 더 올라온 뒤에 나타나게 한다.
      { rootMargin: "0px 0px -8% 0px" },
    );

    // 새로 고침 직후 홈 인트로가 화면을 덮고 있으면, 걷힐 때까지 글자를 모아만 두고 지켜보지 않는다.
    // 인트로 뒤에서 글자가 먼저 나타나 버리지 않게 하기 위해서다. 안전장치는 바로 꺼서 글자가 멈춘 채 기다리게 한다.
    let introDone = false;
    const waiting = new Set<Element>();

    // 아직 멈춰 있는 글자만 지켜본다. 움직임 줄이기를 켠 브라우저에는 애니메이션이 없어 건너뛴다.
    const watch = (el: Element) => {
      if (findAnimation(el, RISE)?.playState !== "paused") return;
      findAnimation(el, REVEAL_FAILSAFE)?.cancel();
      if (introDone) viewObserver.observe(el);
      else waiting.add(el);
    };
    const watchAll = (root: ParentNode) => root.querySelectorAll("[data-reveal]").forEach(watch);

    const stopWaiting = afterIntro(() => {
      introDone = true;
      waiting.forEach((el) => viewObserver.observe(el));
      waiting.clear();
    });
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
      stopWaiting();
      viewObserver.disconnect();
      domObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
