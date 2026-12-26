export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl border border-line bg-card p-6 shadow-[0_10px_30px_rgba(15,93,47,0.06)] ${className}`}>
      {children}
    </div>
  );
}
