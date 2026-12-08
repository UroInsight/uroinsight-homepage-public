export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-tag px-3 py-1 text-label font-medium text-tag-text">
      {children}
    </span>
  );
}
