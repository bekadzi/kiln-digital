export default function Loading() {
  return (
    <div className="container-page py-24 flex items-center justify-center">
      <div className="flex items-center gap-2 text-ink-dim dark:text-ink-lightDim">
        <span className="h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin" />
        <span className="text-xs font-mono">Loading…</span>
      </div>
    </div>
  );
}
