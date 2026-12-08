import NewsList from "@/components/sections/NewsList";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { newsItems, newsPage } from "@/content/news";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.news);

export default function NewsPage() {
  return (
    <main className="flex-1">
      <PageHeader {...newsPage.header} />
      <Container className="pt-section-head pb-section">
        <NewsList items={newsItems} />
      </Container>
    </main>
  );
}
