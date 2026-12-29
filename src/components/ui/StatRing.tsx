export function StatRing({
  value,
  label,
  detail,
  light = false,
}: {
  value: string;
  label: string;
  detail?: string;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className={`flex h-36 w-36 items-center justify-center rounded-full border-[6px] ${
          light ? "border-fresh/70 text-white" : "border-fresh text-forest"
        }`}
      >
        <span className="font-display text-4xl">{value}</span>
      </div>
      <p className={`mt-4 max-w-[16rem] text-sm leading-6 ${light ? "text-white/85" : "text-muted"}`}>{label}</p>
      {detail ? (
        <p className={`mt-2 max-w-[18rem] text-xs leading-5 ${light ? "text-white/70" : "text-muted"}`}>{detail}</p>
      ) : null}
    </div>
  );
}
