export function FactRow({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl bg-cream px-4 py-3">
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-wellness">{item.label}</dt>
          <dd className="mt-1 text-sm leading-6 text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
