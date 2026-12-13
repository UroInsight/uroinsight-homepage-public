"use client";

import { useEffect, useId, useLayoutEffect, useRef } from "react";

type Props = {
  open: boolean;
  /** ESC, 배경 클릭, 닫기 버튼 등 어떤 방법으로 닫혀도 호출된다. */
  onClose: () => void;
  title: React.ReactNode;
  /** 닫기 버튼의 스크린리더용 이름 */
  closeLabel: string;
  children: React.ReactNode;
};

/**
 * 네이티브 <dialog> 기반 모달.
 * 포커스 가두기, ESC 닫기, 배경 비활성화는 브라우저가 처리한다.
 * 열림 상태는 부모가 open/onClose로 관리한다.
 */
export default function Modal({ open, onClose, title, closeLabel, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // 모달을 연 채로 뒤로 가기 등으로 페이지를 떠나면, 페이지는 지워지지 않고 숨겨진다(Next.js cacheComponents).
  // 열린 모달은 뒤 화면 전체를 누를 수 없게 하므로, 숨겨지기 전에 닫는다. 닫히면 close 이벤트로 부모 상태도 닫힘이 된다.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  // 모든 닫기 경로를 dialog.close()로 모아, onClose는 dialog의 close 이벤트에서만 부른다.
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      // 패널 바깥(::backdrop 영역)을 클릭하면 이벤트 대상이 dialog 자신이 된다.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl flex-col overflow-hidden rounded-card bg-white text-body shadow-modal backdrop:bg-overlay/60 open:flex"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-card py-5">
        <h2 id={titleId} className="text-title-3">
          {title}
        </h2>
        <button
          type="button"
          onClick={close}
          aria-label={closeLabel}
          className="-m-2 rounded-full p-2 text-caption transition-colors hover:bg-surface hover:text-body"
        >
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {/* 안을 끝까지 스크롤해도 뒤 페이지로 스크롤이 넘어가지 않게 한다. */}
      <div className="overflow-y-auto overscroll-contain px-card py-6">{children}</div>
    </dialog>
  );
}
