// 목록 앞에 붙는 작은 사각형. 로고의 파란 사각형에서 가져온 모양이다.
// 첫 줄 글자의 세로 가운데에 오도록 줄 높이(1lh)의 절반에서 사각형 크기의 절반을 뺀 만큼 내린다.
export default function ListMarker() {
  return (
    <span
      aria-hidden
      className="mt-[calc(0.5lh-var(--spacing-marker)/2)] size-marker shrink-0 bg-marker"
    />
  );
}
