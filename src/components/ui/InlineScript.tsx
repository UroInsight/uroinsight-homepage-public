/**
 * 화면이 처음 그려지기 전에 바로 실행되는 짧은 스크립트.
 * 서버가 만든 HTML을 브라우저가 읽는 도중에 실행되므로, 방문자 설정에 맞춰 화면을 미리 바로잡을 수 있다.
 * 페이지를 처음 열 때만 실행되고, 사이트 안에서 이동할 때는 실행되지 않는다(text/plain).
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
