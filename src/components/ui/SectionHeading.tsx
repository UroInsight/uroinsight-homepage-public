import type { SectionHeadingContent } from "@/content/types";

export default function SectionHeading({ title, description }: SectionHeadingContent) {
  return (
    // 제목과 설명은 화면에 들어오면 차례로 나타난다(data-reveal).
    <div>
      <h2 data-reveal className="text-title-1">
        {title}
      </h2>
      {description && (
        <p data-reveal className="mt-4 max-w-4xl text-lead whitespace-pre-line text-caption">
          {description}
        </p>
      )}
    </div>
  );
}
