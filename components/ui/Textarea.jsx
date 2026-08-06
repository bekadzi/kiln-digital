export default function Textarea({ label, error, className = "", ...props }) {
  return (
    <label className="flex flex-col gap-1.5">
      {label && (
        <span className="text-xs font-medium text-ink-dim dark:text-ink-lightDim">{label}</span>
      )}
      <textarea
        className={`rounded-sharp border bg-transparent px-3.5 py-2.5 text-sm text-ink dark:text-ink-light placeholder:text-ink-dim/50 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent resize-none ${
          error ? "border-bad" : "border-line dark:border-line-dark"
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-bad">{error}</span>}
    </label>
  );
}
