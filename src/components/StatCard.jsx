export default function StatCard({ label, value, subtitle }) {
  return (
    <div className="rounded-lg border-2 border-ink bg-surface p-5 sm:p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
        {label}
      </p>
      <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-[32px]">
        {value}
      </p>
      {subtitle && (
        <p className="mt-1.5 text-xs text-ink-muted">{subtitle}</p>
      )}
    </div>
  );
}
