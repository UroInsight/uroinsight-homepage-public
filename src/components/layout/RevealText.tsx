"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const SELECTOR = "[data-reveal]:not([data-revealed])";

/**
 * data-reveal을 붙인 글자가 화면에 들어오면 나타나게 한다. 사이트 전체에 하나만 둔다.
 * 함께 들어온 글자에는 순서(--reveal-index)를 매겨 위에서부터 차례로 나타나게 하고,
 * 다른 페이지에서 넘어온 직후에는 맨 위 제목이 나온 다음에 시작하도록 표시한다(after-title).
 * 시간과 간격은 globals.css의 "글자 나타나기"에서 정한다.
 */
export default function RevealText() {
  const pathname = usePathname();
  const isFirstPage = useRef(true);

  useEffect(() => {
    // 처음 연 페이지에서는 제목이 움직이지 않으므로 기다리지 않는다.
    let afterTitle = !isFirstPage.current;
    isFirstPage.current = false;

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        entering.forEach((el, index) => {
          if (!(el instanceof HTMLElement)) return;
          el.style.setProperty("--reveal-index", String(index));
          el.dataset.revealed = afterTitle ? "after-title" : "";
          viewObserver.unobserve(el);
        });
        if (entering.length > 0) afterTitle = false;
      },
      // 화면 아래 끝에 살짝 걸친 글자는 조금 더 올라온 뒤에 나타나게 한다.
      { rootMargin: "0px 0px -8% 0px" },
    );

    const watch = (root: ParentNode) =>
      root.querySelectorAll(SELECTOR).forEach((el) => viewObserver.observe(el));
    watch(document);

    // 탭 전환이나 슬라이드처럼 나중에 새로 그려지는 글자도 지켜본다.
    const domObserver = new MutationObserver((records) => {
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(SELECTOR)) viewObserver.observe(node);
          watch(node);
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
