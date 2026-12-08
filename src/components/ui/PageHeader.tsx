import type { PageHeaderContent } from "@/content/types";
import Container from "./Container";

// 페이지 맨 위의 제목 띠. 색과 크기는 디자인 개편 때 정한다.
export default function PageHeader({ title, description }: PageHeaderContent) {
  return (
    <div className="bg-surface">
      <Container className="py-16 md:py-20">
        <h1 className="text-title-1">{title}</h1>
        {description && <p className="mt-4 text-lead text-caption">{description}</p>}
      </Container>
    </div>
  );
}
