import type { SectionHeadingContent } from "@/content/types";

export default function SectionHeading({ label, title, description }: SectionHeadingContent) {
  return (
    <div>
      <p className="text-label font-semibold tracking-widest text-accent uppercase">{label}</p>
      <h2 className="mt-3 text-title-1">{title}</h2>
      {description && (
        <p className="mt-4 max-w-4xl text-lead whitespace-pre-line text-caption">{description}</p>
      )}
    </div>
  );
}
