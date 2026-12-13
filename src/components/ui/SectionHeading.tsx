import type { SectionHeadingContent } from "@/content/types";
import EmphasisText from "./EmphasisText";

export default function SectionHeading({ title, description }: SectionHeadingContent) {
  return (
    // 제목과 설명은 화면에 들어오면 차례로 나타난다(data-reveal).
    // 제목이 두 줄이 되면 줄 길이를 비슷하게 나눠, 마지막 단어 하나만 다음 줄에 남지 않게 한다(text-balance).
    <div>
      <h2 data-reveal className="text-title-1 text-balance">
        {title}
      </h2>
      {description && (
        <p data-reveal className="mt-4 max-w-4xl text-lead whitespace-pre-line text-caption">
          <EmphasisText text={description} />
        </p>
      )}
    </div>
  );
}
