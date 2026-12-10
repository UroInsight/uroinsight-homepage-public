import AutoplayVideo from "@/components/ui/AutoplayVideo";
import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { demoVideo } from "@/content/solutions";

// 솔루션: 구동 영상
export default function DemoVideo() {
  return (
    <Section id={sectionIds.demoVideo} tone="surface" heading={demoVideo.heading}>
      <AutoplayVideo
        src={demoVideo.src}
        label={demoVideo.label}
        className="aspect-video w-full rounded-card border border-line bg-black"
      />
    </Section>
  );
}
