import ListMarker from "./ListMarker";

/** 줄마다 앞에 작은 파란 사각형(ListMarker)을 붙인 목록. 글자 크기와 줄 사이는 className으로 정한다. */
export default function MarkerList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <ListMarker />
          {item}
        </li>
      ))}
    </ul>
  );
}
