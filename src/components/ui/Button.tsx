import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "inverse" | "inverseOutline";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: ButtonProps) {
  const styles = {
    primary: "bg-forest text-white hover:bg-wellness",
    secondary: "border border-forest bg-white text-forest hover:bg-fresh/30",
    ghost: "px-0 text-forest hover:text-wellness",
    inverse: "bg-white text-forest hover:bg-fresh",
    inverseOutline: "border border-white bg-transparent text-white hover:bg-white/10",
  }[variant];

  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${styles} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
