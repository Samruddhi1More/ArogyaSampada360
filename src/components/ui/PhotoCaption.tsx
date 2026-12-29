export function PhotoCaption({
  place,
  date,
  className = "",
}: {
  place: string;
  date?: string;
  className?: string;
}) {
  return (
    <figcaption className={`mt-2 text-xs leading-5 ${className.includes("text-") ? "" : "text-muted"} ${className}`}>
      {place}
      {date ? ` · ${date}` : ""}
    </figcaption>
  );
}
