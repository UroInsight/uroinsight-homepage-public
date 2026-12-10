import DemoVideo from "@/components/sections/DemoVideo";
import Solutions from "@/components/sections/Solutions";
import Technology from "@/components/sections/Technology";
import PageHeader from "@/components/ui/PageHeader";
import { routes } from "@/content/routes";
import { solutionsPage } from "@/content/solutions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.solutions);

export default function SolutionsPage() {
  return (
    <main className="flex-1">
      <PageHeader {...solutionsPage.header} />
      <Solutions />
      <DemoVideo />
      <Technology />
    </main>
  );
}
