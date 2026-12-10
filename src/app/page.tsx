import CareFlow from "@/components/sections/CareFlow";
import ImagingReadout from "@/components/sections/ImagingReadout";
import Hero from "@/components/sections/Hero";
import HeroIntro from "@/components/sections/HeroIntro";
import Origin from "@/components/sections/Origin";
import ReportPreview from "@/components/sections/ReportPreview";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.home);

export default function Home() {
  return (
    <main className="flex-1">
      <HeroIntro />
      <Hero />
      <Origin />
      <ImagingReadout />
      <CareFlow />
      <ReportPreview />
    </main>
  );
}
