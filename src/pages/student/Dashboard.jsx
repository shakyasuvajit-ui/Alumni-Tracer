import { useState, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";

const TOP_SKILLS = [
  { name: "React.js & Frontend", count: 42, pct: 85, category: "Frontend" },
  { name: "Node.js & Backend", count: 35, pct: 70, category: "Backend" },
  { name: "Data Science", count: 28, pct: 56, category: "Data" },
  { name: "Cloud & DevOps", count: 24, pct: 48, category: "Infrastructure" },
  { name: "UI/UX Design", count: 20, pct: 40, category: "Design" },
];

const CAREER_SECTORS = [
  { name: "Financial Technology/Banking", pct: 40 },
  { name: "SaaS & Enterprise software", pct: 28 },
  { name: "E-Commerce & Retail", pct: 18 },
  { name: "Healthcare", pct: 14 },
];

const ALUMNI_OUTCOMES = [
  { name: "Software Development", pct: 48 },
  { name: "Data Roles", pct: 22 },
  { name: "Higher Studies", pct: 18 },
  { name: "Teaching & Education", pct: 12 },
];

const ALUMNI_TIPS = [
  {
    quote: "Intern early. It changed my first offer.",
    author: "Sita Maharjan",
    role: "Frontend Engineer",
  },
  {
    quote: "Learn SQL before placements.",
    author: "Rohan Shrestha",
    role: "Data Analyst",
  },
  {
    quote: "Build one real project, not five tutorials.",
    author: "Anisha Karki",
    role: "Full-stack Developer",
  },
];

export default function Dashboard() {
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "border-b-2 border-black pb-1 font-semibold text-black"
      : "pb-1 text-neutral-500 hover:text-black";

  function handleFilterSubmit(e) {
    e.preventDefault();
    setActiveQuery(searchInput.trim().toLowerCase());
  }

  function handleClear() {
    setSearchInput("");
    setActiveQuery("");
  }

  const filteredSkills = useMemo(() => {
    if (!activeQuery) return TOP_SKILLS;
    return TOP_SKILLS.filter(
      (s) =>
        s.name.toLowerCase().includes(activeQuery) ||
        s.category.toLowerCase().includes(activeQuery)
    );
  }, [activeQuery]);

  const filteredSectors = useMemo(() => {
    if (!activeQuery) return CAREER_SECTORS;
    return CAREER_SECTORS.filter((s) =>
      s.name.toLowerCase().includes(activeQuery)
    );
  }, [activeQuery]);

  const filteredOutcomes = useMemo(() => {
    if (!activeQuery) return ALUMNI_OUTCOMES;
    return ALUMNI_OUTCOMES.filter((o) =>
      o.name.toLowerCase().includes(activeQuery)
    );
  }, [activeQuery]);

  const filteredTips = useMemo(() => {
    if (!activeQuery) return ALUMNI_TIPS;
    return ALUMNI_TIPS.filter(
      (t) =>
        t.quote.toLowerCase().includes(activeQuery) ||
        t.author.toLowerCase().includes(activeQuery) ||
        t.role.toLowerCase().includes(activeQuery)
    );
  }, [activeQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      {/* Header */}
      <header className="border-b-2 border-black bg-white px-6 py-4 shadow-sm">
        <div className="flex w-full items-center justify-between px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss-600">
              Alumni Skill Tracer
            </p>
            <h1 className="font-display text-xl font-bold">Dashboard</h1>
          </div>

          <nav className="flex items-center gap-6 text-sm">
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/alumnidirectory" className={navLinkClass}>
              Alumni Directory
            </NavLink>
            <NavLink to="/careerpaths" className={navLinkClass}>
              Career Paths
            </NavLink>
            <NavLink to="/questions" className={navLinkClass}>
              Q&amp;A
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <span className="font-medium text-moss-700">John Doe</span>
            <Link to="/signup" className="text-sm font-semibold hover:underline">
              Sign out
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-screen-2xl space-y-8 bg-slate-50 px-6 py-8">
        {/* Filter Bar */}
        <form
          onSubmit={handleFilterSubmit}
          className="flex flex-col gap-3 rounded-lg border-2 border-black bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="w-full sm:w-80">
            <Input
              type="text"
              placeholder="Search skills, industries..."
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                if (e.target.value === "") setActiveQuery("");
              }}
            />
          </div>
          <div className="flex items-center gap-3">
            {activeQuery && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-semibold text-moss-700 hover:underline"
              >
                Clear filter
              </button>
            )}
            <Button type="submit" variant="primary" size="md">
              Filter Results
            </Button>
          </div>
        </form>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="rounded-lg border-2 border-black bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-ink/60">
              Total Tracked
            </p>
            <p className="mt-2 text-3xl font-extrabold text-moss-700">69</p>
          </div>

          <div className="rounded-lg border-2 border-black bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-ink/60">
              Top Skill
            </p>
            <p className="mt-2 text-2xl font-extrabold">React.js</p>
          </div>
        </div>

        {/* Row 1: Skills & Career Sectors */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-6 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">
                Top In-demand Alumni skills
              </h2>
              <p className="text-sm text-ink/60">
                Based on verified alumni profiles
              </p>
            </div>

            {filteredSkills.length === 0 ? (
              <p className="text-sm text-ink/50">No matching skills found.</p>
            ) : (
              <div className="space-y-4">
                {filteredSkills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{skill.name}</span>
                      <span className="text-ink/60">{skill.count} alumni</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-slate-300 bg-slate-100">
                      <div
                        className="h-full rounded-full bg-black transition-all duration-300"
                        style={{ width: `${skill.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">
                Top Career Sectors
              </h2>
              <p className="text-sm text-ink/60">
                Distribution across industries
              </p>
            </div>

            {filteredSectors.length === 0 ? (
              <p className="text-sm text-ink/50">No matching sectors found.</p>
            ) : (
              <div className="space-y-4">
                {filteredSectors.map((sector) => (
                  <div key={sector.name} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{sector.name}</span>
                      <span className="text-ink/60">{sector.pct}%</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-slate-300 bg-slate-100">
                      <div
                        className="h-full rounded-full bg-black transition-all duration-300"
                        style={{ width: `${sector.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Row 2: Alumni Outcomes & Latest Tips */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-6 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">
                Where BTech Ed alumni ended up
              </h2>
              <p className="text-sm text-ink/60">Primary post-graduation paths</p>
            </div>

            {filteredOutcomes.length === 0 ? (
              <p className="text-sm text-ink/50">No matching paths found.</p>
            ) : (
              <div className="space-y-4">
                {filteredOutcomes.map((outcome) => (
                  <div key={outcome.name} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{outcome.name}</span>
                      <span className="text-ink/60">{outcome.pct}%</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-slate-300 bg-slate-100">
                      <div
                        className="h-full rounded-full bg-black transition-all duration-300"
                        style={{ width: `${outcome.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">
                Latest tips from Alumni
              </h2>
            </div>

            {filteredTips.length === 0 ? (
              <p className="text-sm text-ink/50">No matching tips found.</p>
            ) : (
              <div className="space-y-4">
                {filteredTips.map((tip) => (
                  <div key={tip.author} className="rounded-xl bg-slate-50 p-5">
                    <p className="text-base font-medium text-slate-900">
                      “{tip.quote}”
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      {tip.author} · {tip.role}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}