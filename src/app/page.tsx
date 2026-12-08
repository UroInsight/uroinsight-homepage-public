import Hero from "@/components/sections/Hero";
import HeroIntro from "@/components/sections/HeroIntro";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.home);

export default function Home() {
  return (
    <main className="flex-1">
      <HeroIntro />
      <Hero />
    </main>
  );
}
