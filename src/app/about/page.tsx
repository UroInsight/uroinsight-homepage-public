import Leadership from "@/components/sections/Leadership";
import PageHeader from "@/components/ui/PageHeader";
import { aboutPage } from "@/content/about";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.about);

export default function AboutPage() {
  return (
    <>
      <PageHeader {...aboutPage.header} />
      <Leadership />
    </>
  );
}
