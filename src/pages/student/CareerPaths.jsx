import { useState, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";

const PROGRAMS = [
  "BTech Ed in IT",
  "BE Computer",
  "BBA",
  "BSc Environmental",
];

const BATCH_RANGES = ["2020 – 2026", "2020 – 2023", "2024 – 2026"];

const INDUSTRIES = [
  "All industries",
  "Financial Technology/Banking",
  "SaaS & Enterprise software",
  "E-Commerce & Retail",
  "Healthcare",
];

const OUTCOMES_BY_PROGRAM = {
  "BTech Ed in IT": [
    { label: "Software Development", pct: 40 },
    { label: "Higher Studies", pct: 20 },
    { label: "Data Roles", pct: 15 },
    { label: "Teaching & Education", pct: 10 },
    { label: "Design / UX", pct: 8 },
    { label: "Other", pct: 7 },
  ],
  "BE Computer": [
    { label: "Software Development", pct: 55 },
    { label: "Higher Studies", pct: 22 },
    { label: "Data Roles", pct: 12 },
    { label: "Design / UX", pct: 5 },
    { label: "Teaching & Education", pct: 3 },
    { label: "Other", pct: 3 },
  ],
  BBA: [
    { label: "Business & Operations", pct: 44 },
    { label: "Higher Studies", pct: 25 },
    { label: "Financial Services", pct: 18 },
    { label: "Product & Marketing", pct: 8 },
    { label: "Other", pct: 5 },
  ],
  "BSc Environmental": [
    { label: "Research & Conservation", pct: 38 },
    { label: "Higher Studies", pct: 30 },
    { label: "Teaching & Education", pct: 16 },
    { label: "Policy & NGOs", pct: 10 },
    { label: "Other", pct: 6 },
  ],
};

const ROLE_SKILLS = {
  "Software Developer": [
    { name: "JavaScript", pct: 90 },
    { name: "React.js", pct: 78 },
    { name: "Git", pct: 72 },
    { name: "SQL", pct: 56 },
    { name: "Node.js", pct: 49 },
  ],
  "Data Analyst": [
    { name: "SQL", pct: 92 },
    { name: "Python", pct: 84 },
    { name: "Excel / Spreadsheets", pct: 80 },
    { name: "Power BI / Tableau", pct: 65 },
    { name: "Statistics", pct: 58 },
  ],
  "UI/UX Designer": [
    { name: "Figma", pct: 95 },
    { name: "Prototyping", pct: 82 },
    { name: "User Research", pct: 74 },
    { name: "Design Systems", pct: 61 },
    { name: "HTML / CSS", pct: 45 },
  ],
  DevOps: [
    { name: "Linux", pct: 91 },
    { name: "Docker", pct: 85 },
    { name: "AWS / Cloud", pct: 79 },
    { name: "CI/CD Pipelines", pct: 74 },
    { name: "Kubernetes", pct: 52 },
  ],
};

const TARGET_ROLE_PROFILES = {
  "frontend developer": {
    title: "Frontend Developer",
    alumniCount: 14,
    coveragePct: 68,
    skills: [
      { name: "JavaScript", level: "Expert", pct: 92 },
      { name: "React.js", level: "Expert", pct: 88 },
      { name: "HTML / CSS", level: "Intermediate", pct: 70 },
      { name: "TypeScript", level: "Intermediate", pct: 56 },
      { name: "Testing", level: "Beginner", pct: 28 },
    ],
    covered: ["JavaScript", "HTML / CSS", "Git", "Data structures"],
    gaps: ["TypeScript", "Testing", "CI/CD", "REST API design"],
  },
  "data analyst": {
    title: "Data Analyst",
    alumniCount: 9,
    coveragePct: 62,
    skills: [
      { name: "SQL", level: "Expert", pct: 90 },
      { name: "Python", level: "Intermediate", pct: 74 },
      { name: "Data Cleaning", level: "Intermediate", pct: 68 },
      { name: "Power BI", level: "Intermediate", pct: 55 },
      { name: "A/B Testing", level: "Beginner", pct: 32 },
    ],
    covered: ["Python", "SQL", "Statistics", "Database systems"],
    gaps: ["Power BI", "ETL pipelines", "A/B Testing", "Business metrics"],
  },
  "ui/ux designer": {
    title: "UI/UX Designer",
    alumniCount: 6,
    coveragePct: 54,
    skills: [
      { name: "Figma", level: "Expert", pct: 94 },
      { name: "Wireframing", level: "Expert", pct: 86 },
      { name: "User Testing", level: "Intermediate", pct: 65 },
      { name: "HTML / CSS", level: "Intermediate", pct: 52 },
      { name: "Accessibility", level: "Beginner", pct: 30 },
    ],
    covered: ["HCI basics", "HTML / CSS", "Visual design"],
    gaps: ["Figma", "Design systems", "Usability testing", "WCAG accessibility"],
  },
};

export default function CareerPaths() {
  // Pending filter selections
  const [programInput, setProgramInput] = useState("BTech Ed in IT");
  const [batchInput, setBatchInput] = useState("2020 – 2026");
  const [industryInput, setIndustryInput] = useState("All industries");

  // Applied filter states
  const [appliedProgram, setAppliedProgram] = useState("BTech Ed in IT");
  const [appliedBatch, setAppliedBatch] = useState("2020 – 2026");
  const [appliedIndustry, setAppliedIndustry] = useState("All industries");

  // Role tabs & target role input
  const [selectedRoleTab, setSelectedRoleTab] = useState("Software Developer");
  const [targetRoleInput, setTargetRoleInput] = useState("Frontend Developer");

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "border-b-2 border-black pb-1 font-semibold text-black"
      : "pb-1 text-neutral-500 hover:text-black";

  function handleUpdatePaths(e) {
    e.preventDefault();
    setAppliedProgram(programInput);
    setAppliedBatch(batchInput);
    setAppliedIndustry(industryInput);
  }

  const currentOutcomes = useMemo(() => {
    const base = OUTCOMES_BY_PROGRAM[appliedProgram] || OUTCOMES_BY_PROGRAM["BTech Ed in IT"];
    if (appliedIndustry === "All industries" && appliedBatch === "2020 – 2026") {
      return base;
    }
    // Slight deterministic adjustment when filtering by specific batch/industry
    return base.map((item, idx) => ({
      ...item,
      pct: Math.max(4, Math.min(65, item.pct + (idx === 0 ? 4 : -1))),
    }));
  }, [appliedProgram, appliedBatch, appliedIndustry]);

  const activeTargetProfile = useMemo(() => {
    const normalized = targetRoleInput.trim().toLowerCase();
    if (TARGET_ROLE_PROFILES[normalized]) {
      return TARGET_ROLE_PROFILES[normalized];
    }
    const partialMatch = Object.keys(TARGET_ROLE_PROFILES).find((key) =>
      key.includes(normalized) && normalized.length > 2
    );
    return partialMatch
      ? TARGET_ROLE_PROFILES[partialMatch]
      : TARGET_ROLE_PROFILES["frontend developer"];
  }, [targetRoleInput]);

  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      {/* Header matching Dashboard & Alumni Directory */}
      <header className="border-b-2 border-black bg-white px-6 py-4 shadow-sm">
        <div className="flex w-full items-center justify-between px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss-600">
              Alumni Skill Tracer
            </p>
            <h1 className="font-display text-xl font-bold">Career Path Explorer</h1>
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
      <div className="mx-auto max-w-screen-2xl space-y-8 px-6 py-8">
        {/* Top Filter Bar */}
        <form
          onSubmit={handleUpdatePaths}
          className="grid grid-cols-1 items-end gap-4 rounded-lg border-2 border-black bg-white p-5 shadow-sm lg:grid-cols-12"
        >
          <div className="lg:col-span-3">
            <label className="mb-1.5 block text-xs font-medium text-ink/60">
              Program
            </label>
            <select
              value={programInput}
              onChange={(e) => setProgramInput(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-black"
            >
              {PROGRAMS.map((prog) => (
                <option key={prog} value={prog}>
                  {prog}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label className="mb-1.5 block text-xs font-medium text-ink/60">
              Graduation batches
            </label>
            <select
              value={batchInput}
              onChange={(e) => setBatchInput(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-black"
            >
              {BATCH_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4">
            <label className="mb-1.5 block text-xs font-medium text-ink/60">
              Industry
            </label>
            <select
              value={industryInput}
              onChange={(e) => setIndustryInput(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-black"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <Button type="submit" variant="primary" size="md" className="w-full">
              Update paths
            </Button>
          </div>
        </form>

        {/* Row 1: Alumni Outcomes & Skills by Role */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 1: Where did alumni go? */}
          <div className="space-y-6 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">
                Where did {appliedProgram} alumni go?
              </h2>
              {(appliedBatch !== "2020 – 2026" || appliedIndustry !== "All industries") && (
                <p className="mt-0.5 text-xs text-ink/60">
                  Filtered by {appliedBatch} &middot; {appliedIndustry}
                </p>
              )}
            </div>

            <div className="space-y-4">
              {currentOutcomes.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{item.label}</span>
                    <span className="text-ink/60">{item.pct}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-slate-300 bg-slate-100">
                    <div
                      className="h-full rounded-full bg-black transition-all duration-300"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Most common skills by role */}
          <div className="space-y-6 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">
                Most common skills by role
              </h2>

              {/* Role Pill Tabs */}
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.keys(ROLE_SKILLS).map((role) => {
                  const active = selectedRoleTab === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRoleTab(role)}
                      className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                        active
                          ? "border-black bg-black text-white"
                          : "border-slate-300 bg-white text-ink hover:border-black"
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              {ROLE_SKILLS[selectedRoleTab].map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{skill.name}</span>
                    <span className="text-ink/60">{skill.pct}%</span>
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
          </div>
        </div>

        {/* Row 2: "You are here" & Skill gap indicator */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 3: "You are here" */}
          <div className="space-y-5 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">“You are here”</h2>
              <p className="text-sm text-ink/60">
                Enter a target role to see the skill profile of alumni who got it
              </p>
            </div>

            <div>
              <Input
                label="Target role"
                type="text"
                placeholder="e.g. Frontend Developer, Data Analyst, UI/UX Designer"
                value={targetRoleInput}
                onChange={(e) => setTargetRoleInput(e.target.value)}
              />
            </div>

            <p className="text-xs font-medium text-ink/60">
              {activeTargetProfile.alumniCount} alumni hold this role. Skill level they report:
            </p>

            <div className="space-y-4">
              {activeTargetProfile.skills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{skill.name}</span>
                    <span className="font-medium text-ink/60">{skill.level}</span>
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
          </div>

          {/* Card 4: Skill gap indicator */}
          <div className="space-y-6 rounded-lg border-2 border-black bg-white p-6 shadow-sm">
            <div>
              <h2 className="font-display text-lg font-bold">Skill gap indicator</h2>
            </div>

            {/* Highlighted Percentage Banner */}
            <div className="flex items-center gap-4 rounded-xl bg-slate-100 p-5">
              <span className="font-display text-4xl font-extrabold text-moss-700">
                {activeTargetProfile.coveragePct}%
              </span>
              <p className="text-sm font-medium text-ink/75">
                of the skills alumni use at work are covered by the current syllabus.
              </p>
            </div>

            {/* Covered by syllabus */}
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink/60">
                Covered by syllabus
              </p>
              <div className="flex flex-wrap gap-2">
                {activeTargetProfile.covered.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black px-3.5 py-1.5 text-xs font-medium text-white"
                  >
                    <span>&#10003;</span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Gap: Used at work, not in syllabus */}
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink/60">
                Gap &middot; Used at work, not in syllabus
              </p>
              <div className="flex flex-wrap gap-2">
                {activeTargetProfile.gaps.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-dashed border-black bg-white px-3.5 py-1.5 text-xs font-medium text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}