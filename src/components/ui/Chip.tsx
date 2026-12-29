export function Chip({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "gold" | "maroon";
}) {
  const styles =
    tone === "maroon" || tone === "gold"
      ? "bg-maroon/10 text-maroon"
      : "bg-fresh/40 text-forest";

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles}`}>
      {children}
    </span>
  );
}
