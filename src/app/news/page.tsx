import NewsList from "@/components/sections/NewsList";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { newsItems, newsPage } from "@/content/news";

export default function NewsPage() {
  return (
    <main className="flex-1">
      <PageHeader {...newsPage.header} />
      <Container className="py-12 md:py-16">
        <NewsList items={newsItems} />
      </Container>
    </main>
  );
}
