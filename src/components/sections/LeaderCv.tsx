"use client";

import { useState } from "react";
import { linkStyles } from "@/components/ui/linkStyles";
import Modal from "@/components/ui/Modal";

type Props = {
  /** 모달 제목(임원 이름과 직함) */
  title: React.ReactNode;
  openLabel: string;
  closeLabel: string;
  /** 모달 안에 보여 줄 약력. 서버에서 그려 넘기므로 약력 글은 이 컴포넌트의 브라우저 코드에 실리지 않는다. */
  children: React.ReactNode;
};

/** 임원 카드의 '약력 보기' 버튼과 약력 모달. 여닫는 상태만 브라우저에서 다룬다. */
export default function LeaderCv({ title, openLabel, closeLabel, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={linkStyles()}
      >
        {openLabel}
      </button>

      <Modal open={open} onClose={() => setOpen(false)} closeLabel={closeLabel} title={title}>
        {children}
      </Modal>
    </>
  );
}
