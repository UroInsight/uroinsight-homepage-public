import Section from "@/components/ui/Section";
import { sectionIds } from "@/content/routes";
import { contact } from "@/content/contact";

// 주소와 연락처. 회사소개의 카드 묶음과 같은 모양으로 나란히 둔다.
export default function Contact() {
  return (
    <Section id={sectionIds.contact}>
      <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
        {contact.groups.map((group) => (
          <li key={group.title} className="bg-white p-card">
            <h2 data-reveal className="text-small font-semibold text-caption">
              {group.title}
            </h2>
            <dl data-reveal className="mt-4 space-y-2 text-lead">
              {group.items.map((item) => (
                <div key={item.value} className="flex gap-3">
                  {item.label && (
                    <dt className="w-16 shrink-0 font-semibold text-caption">{item.label}</dt>
                  )}
                  <dd className="[overflow-wrap:anywhere] select-all">{item.value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </Section>
  );
}
