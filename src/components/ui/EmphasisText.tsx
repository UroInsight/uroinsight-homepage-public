/**
 * 콘텐츠 글 안에서 **로 감싼 부분을 한 단계 큰(text-title-3) 굵은 남색 글자로 강조한다.
 * 글자만 커지고 줄 높이는 둘레 글을 따르므로 줄 간격은 그대로다.
 * 예: "환자의 **종합 리포트**를 제공합니다." → "종합 리포트"만 강조된다.
 */
export default function EmphasisText({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        // **로 나누면 홀수 번째 조각이 ** 안쪽 글이다.
        i % 2 === 1 ? (
          <strong key={i} className="text-title-3 text-accent">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
