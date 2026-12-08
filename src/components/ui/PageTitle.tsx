"use client";

import { ViewTransition } from "react";

/**
 * 페이지 맨 위 제목 글자 묶음. 사이트 안에서 페이지를 옮기면 이 묶음만 움직인다.
 * 이전 페이지의 제목과 새 페이지의 제목이 같은 이름(page-title)으로 한 쌍이 되어,
 * 이전 제목은 흐려지고 새 제목은 떠오르며 나타난다(모양은 globals.css의 .page-title).
 */
export default function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition name="page-title" share="page-title" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
