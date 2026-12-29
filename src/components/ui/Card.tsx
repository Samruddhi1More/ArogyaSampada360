export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full flex-col rounded-3xl border border-line bg-card p-6 shadow-[0_8px_24px_rgba(15,93,47,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}
