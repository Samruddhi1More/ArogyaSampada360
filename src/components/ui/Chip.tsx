export function Chip({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "gold";
}) {
  const styles =
    tone === "gold"
      ? "bg-[#f4ead2] text-[#7a5b16]"
      : "bg-fresh/40 text-forest";

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles}`}>
      {children}
    </span>
  );
}
