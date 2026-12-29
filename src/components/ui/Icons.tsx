export function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-fresh/40 text-forest">
      {children}
    </span>
  );
}

function Icon({ children, className = "h-6 w-6" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      {children}
    </svg>
  );
}

export function HeartIcon() {
  return (
    <Icon>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.6-7 10-7 10z" />
      <path d="M4 12h3l2-3 3 6 2-3h6" />
    </Icon>
  );
}

export function LotusIcon() {
  return (
    <Icon>
      <path d="M12 20c4-3 6-6 6-9-3 0-5 1-6 3-1-2-3-3-6-3 0 3 2 6 6 9z" />
      <path d="M12 14c0-4 1.5-7 4-9-1 3-1 6 0 8" />
      <path d="M12 14c0-4-1.5-7-4-9 1 3 1 6 0 8" />
    </Icon>
  );
}

export function PeopleIcon() {
  return (
    <Icon>
      <circle cx="9" cy="8" r="3" />
      <circle cx="16" cy="9" r="2.5" />
      <path d="M3.5 19c.8-3 2.8-4.5 5.5-4.5S13.7 16 14.5 19" />
      <path d="M14 14.8c1.8.2 3.3 1.4 4 4.2" />
    </Icon>
  );
}

export function LeafIcon() {
  return (
    <Icon>
      <path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z" />
      <path d="M5 19c3-5 7-9 14-14" />
    </Icon>
  );
}

export function ArrowIcon() {
  return (
    <Icon className="h-4 w-4">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </Icon>
  );
}

export function DietIcon() {
  return (
    <Icon>
      <path d="M12 3c4 4 6 7 6 10a6 6 0 1 1-12 0c0-3 2-6 6-10z" />
    </Icon>
  );
}

export function ExerciseIcon() {
  return (
    <Icon>
      <circle cx="12" cy="5" r="2" />
      <path d="M8 21l2-7 2 3 2-3 2 7" />
      <path d="M7 11h10" />
    </Icon>
  );
}

export function SleepIcon() {
  return (
    <Icon>
      <path d="M15 4a7 7 0 1 0 5 12 8 8 0 1 1-5-12z" />
    </Icon>
  );
}

export function CampIcon() {
  return (
    <Icon>
      <path d="M4 20h16" />
      <path d="M12 4l8 16H4L12 4z" />
    </Icon>
  );
}

export function CalendarIcon() {
  return (
    <Icon>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </Icon>
  );
}

export function LocationIcon() {
  return (
    <Icon>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Icon>
  );
}

export function CheckIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </Icon>
  );
}

export function PhoneIcon() {
  return (
    <Icon>
      <path d="M7 3h4l1 4-2 2a12 12 0 0 0 5 5l2-2 4 1v4c0 1-1 2-2 2C10 19 5 14 5 5c0-1 1-2 2-2z" />
    </Icon>
  );
}

export function WomenIcon() {
  return (
    <Icon>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M12 11.5v8M9 16h6" />
    </Icon>
  );
}
