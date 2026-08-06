export default function SectionKicker({ children }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-accent mb-3">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}
