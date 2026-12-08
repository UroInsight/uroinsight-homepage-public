import type { SectionHeadingContent } from "@/content/types";

export default function SectionHeading({ title, description }: SectionHeadingContent) {
  return (
    <div>
      <h2 className="text-title-1">{title}</h2>
      {description && (
        <p className="mt-4 max-w-4xl text-lead whitespace-pre-line text-caption">{description}</p>
      )}
    </div>
  );
}
