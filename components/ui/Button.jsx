import Link from "next/link";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-dark border border-accent",
  secondary:
    "bg-transparent text-ink dark:text-ink-light border border-line dark:border-line-dark hover:border-ink/40 dark:hover:border-ink-light/40",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const cls = `inline-flex items-center gap-2 rounded-sharp px-5 py-2.5 text-sm font-medium transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
