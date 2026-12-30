export default function Input({
  label,
  error,
  hint,
  className = "",
  id,
  name,
  ...rest
}) {
  const inputId = id || name;

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-[13px] font-semibold text-ink/80"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink-muted/70 focus:border-ink focus:ring-2 focus:ring-ink/10 ${
          error ? "border-clay" : "border-line"
        }`}
        {...rest}
      />

      {error ? (
        <p className="mt-1.5 text-xs font-medium text-clay">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}
