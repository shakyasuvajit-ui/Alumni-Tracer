export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  disabled = false,
  ...rest
}) {
  const base =
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border font-semibold transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary:
      "border-transparent bg-ink text-white shadow-sm hover:bg-moss-500",
    outline:
      "border-ink bg-surface text-ink hover:bg-canvas",
    ghost:
      "border-transparent bg-transparent text-ink hover:bg-ink/5",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-sm",
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span
          className={`h-3.5 w-3.5 animate-spin rounded-full border-2 ${
            variant === "primary"
              ? "border-white/40 border-t-white"
              : "border-ink/30 border-t-ink"
          }`}
        />
      )}
      {children}
    </button>
  );
}
