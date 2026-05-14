export function AdSlot({
  label = "مساحة إعلانية",
  variant = "default",
}: {
  label?: string;
  variant?: "default" | "compact";
}) {
  const compact = variant === "compact";
  return (
    <div className={compact ? "my-6" : "my-12"}>
      <p className="text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground/70 text-center mb-2">
        {label}
      </p>
      <div
        className={
          "relative rounded-2xl border border-dashed border-border/80 bg-[var(--beige)]/40 text-center soft-shadow overflow-hidden " +
          (compact ? "px-5 py-5" : "px-6 py-10")
        }
        aria-label="Google AdSense placeholder"
      >
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ background: "var(--gradient-gold)" }}
        />
        <div className="relative">
          <p className="text-xs text-muted-foreground tracking-wide">
            Google AdSense — Responsive Slot
          </p>
          {!compact && (
            <p className="text-[0.7rem] text-muted-foreground/70 mt-1">
              728×90 / 336×280 / Responsive
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
