import AppHeader from "../../components/AppHeader";
import Card from "../../components/Card";
import StatCard from "../../components/StatCard";

const ADMIN_NAV_ITEMS = [
  { to: "/admin/analytics", label: "Analytics" },
  { to: "/admin/skilldatabase", label: "Skill Database" },
  { to: "/admin/reports", label: "Reports" },
];

const PLACEMENT_TRENDS = [
  { year: "2020", placed: 8 },
  { year: "2021", placed: 10 },
  { year: "2022", placed: 12 },
  { year: "2023", placed: 11 },
  { year: "2024", placed: 14 },
  { year: "2025", placed: 16 },
  { year: "2026", placed: 15, current: true },
];

const DEPARTMENT_STATS = [
  { department: "BTech Ed in IT", alumni: 24, employed: 19 },
  { department: "BE Computer", alumni: 18, employed: 15 },
  { department: "BBA", alumni: 15, employed: 12 },
  { department: "BSc Environmental", alumni: 12, employed: 8 },
];

const MAX_PLACED = Math.max(...PLACEMENT_TRENDS.map((item) => item.placed));

export default function Analytics() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <AppHeader
        brand="Alumni Tracer"
        title="Admin Dashboard"
        navItems={ADMIN_NAV_ITEMS}
        userName="Admin"
      />

      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* KPI Row */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          <StatCard
            label="Total tracked"
            value="69"
            subtitle="Alumni profiles"
          />
          <StatCard
            label="Employment rate"
            value="91%"
            subtitle="Of respondents, 2026"
          />
        </div>

        {/* Placement Trends Bar Chart */}
        <Card
          title="Placement trends by year"
          subtitle="Alumni placed per graduation year"
        >
          <div className="overflow-x-auto pt-4">
            <div className="flex h-60 min-w-[320px] items-end justify-between gap-2 px-1 sm:gap-6 sm:px-6">
              {PLACEMENT_TRENDS.map((item) => {
                const heightPct = Math.round((item.placed / MAX_PLACED) * 100);
                return (
                  <div
                    key={item.year}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs font-semibold text-ink">
                      {item.placed}
                    </span>
                    <div className="flex w-full max-w-[54px] flex-1 items-end">
                      <div
                        className={`w-full rounded-[5px] transition-all duration-300 ${
                          item.current ? "bg-ink" : "bg-bar-muted"
                        }`}
                        style={{ height: `${heightPct}%` }}
                        aria-label={`${item.year}: ${item.placed} alumni placed`}
                      />
                    </div>
                    <span className="text-xs font-medium text-ink-muted">
                      {item.year}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Department-wise Stats Table */}
        <Card title="Department-wise stats">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-subtle text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                  <th className="rounded-l-md px-4 py-3 font-bold">Department</th>
                  <th className="px-4 py-3 font-bold">Alumni</th>
                  <th className="rounded-r-md px-4 py-3 font-bold">Employed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle">
                {DEPARTMENT_STATS.map((row) => (
                  <tr key={row.department} className="hover:bg-canvas/70">
                    <td className="px-4 py-3.5 font-medium text-ink">
                      {row.department}
                    </td>
                    <td className="px-4 py-3.5 text-ink">{row.alumni}</td>
                    <td className="px-4 py-3.5 text-ink">{row.employed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
}
