import Contact from "@/components/sections/Contact";
import PageHeader from "@/components/ui/PageHeader";
import { contact } from "@/content/contact";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(routes.contact);

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHeader {...contact.header} />
      <Contact />
    </main>
  );
}
