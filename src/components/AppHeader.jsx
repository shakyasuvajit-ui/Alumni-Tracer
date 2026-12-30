import { Link, NavLink } from "react-router-dom";

export default function AppHeader({
  brand = "Alumni Tracer",
  title,
  navItems = [],
  userName,
  signOutTo = "/auth/signup",
}) {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "relative whitespace-nowrap pb-1.5 text-sm font-semibold text-ink after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-6 after:-translate-x-1/2 after:bg-ink"
      : "whitespace-nowrap pb-1.5 text-sm font-medium text-ink-muted transition hover:text-ink";

  return (
    <header className="border-b-2 border-ink bg-surface">
      <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
            {brand}
          </p>
          <h1 className="truncate font-display text-xl font-bold leading-tight text-ink">
            {title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-4 text-sm md:order-3">
          <span className="font-semibold text-ink">{userName}</span>
          <Link
            to={signOutTo}
            className="text-sm font-medium text-ink-muted transition hover:text-ink hover:underline"
          >
            Sign out
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="flex w-full items-center gap-5 overflow-x-auto pb-0.5 md:order-2 md:w-auto md:justify-center md:gap-7 md:overflow-visible md:pb-0"
        >
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
              {item.badge > 0 && (
                <span className="ml-2 inline-flex items-center justify-center rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold leading-none text-white">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
