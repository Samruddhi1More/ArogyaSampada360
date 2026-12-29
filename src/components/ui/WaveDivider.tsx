export function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`leading-none ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 80" className="h-10 w-full text-cream sm:h-14" preserveAspectRatio="none">
        <path
          fill="currentColor"
          d="M0 40c180 40 360 40 540 10s360-50 540-20 270 40 360 20v30H0z"
        />
      </svg>
    </div>
  );
}
