import { useState, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";

const MOCK_ALUMNI = [
  {
    id: "1",
    initials: "SM",
    name: "Sita Maharjan",
    role: "Frontend Engineer",
    company: "Himalayan Tech",
    department: "BTech Ed in IT",
    year: "2023",
    industry: "Financial Technology/Banking",
    skills: ["React.js", "TypeScript", "Figma"],
    updatedAt: 6,
  },
  {
    id: "2",
    initials: "RS",
    name: "Rohan Shrestha",
    role: "Data Analyst",
    company: "Everest Pay",
    department: "BTech Ed in IT",
    year: "2022",
    industry: "Financial Technology/Banking",
    skills: ["SQL", "Python", "Power BI"],
    updatedAt: 5,
  },
  {
    id: "3",
    initials: "AK",
    name: "Anisha Karki",
    role: "Full-stack Developer",
    company: "Patan Softworks",
    department: "BTech Ed in IT",
    year: "2023",
    industry: "Financial Technology/Banking",
    skills: ["Node.js", "PostgreSQL", "React.js"],
    updatedAt: 4,
  },
  {
    id: "4",
    initials: "BT",
    name: "Bikash Thapa",
    role: "DevOps Engineer",
    company: "Bagmati Cloud",
    department: "BTech Ed in IT",
    year: "2021",
    industry: "SaaS & Enterprise software",
    skills: ["AWS", "Docker", "CI/CD"],
    updatedAt: 3,
  },
  {
    id: "5",
    initials: "PG",
    name: "Pooja Gurung",
    role: "UI/UX Designer",
    company: "Lumbini Health Systems",
    department: "BTech Ed in IT",
    year: "2024",
    industry: "Healthcare",
    skills: ["Figma", "Prototyping", "User research"],
    updatedAt: 2,
  },
  {
    id: "6",
    initials: "SA",
    name: "Sandesh Adhikari",
    role: "Higher Studies",
    company: "MSc Data Science",
    department: "BTech Ed in IT",
    year: "2022",
    industry: "SaaS & Enterprise software",
    skills: ["Python", "Machine learning", "Research"],
    updatedAt: 1,
  },
];

const DEPARTMENTS = ["BTech Ed in IT", "BE Computer", "BBA", "BSc Environmental"];
const YEARS = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];
const INDUSTRIES = [
  "Financial Technology/Banking",
  "Healthcare",
  "E-Commerce & Retail",
  "SaaS & Enterprise software",
];
const SKILLS = ["React.js", "SQL", "Python", "Figma", "AWS"];

export default function AlumniDirectory() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [selectedYears, setSelectedYears] = useState([]);
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [sortBy, setSortBy] = useState("recent");

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "border-b-2 border-black pb-1 font-semibold text-black"
      : "pb-1 text-neutral-500 hover:text-black";

  function toggleFilter(list, setList, value) {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  }

  function clearAll() {
    setSearchInput("");
    setSearchQuery("");
    setSelectedDepartments([]);
    setSelectedYears([]);
    setSelectedIndustries([]);
    setSelectedSkills([]);
  }

  function handleSearch(e) {
    e.preventDefault();
    setSearchQuery(searchInput.trim().toLowerCase());
  }

  const filteredAlumni = useMemo(() => {
    return MOCK_ALUMNI.filter((person) => {
      const matchesSearch =
        !searchQuery ||
        person.name.toLowerCase().includes(searchQuery) ||
        person.role.toLowerCase().includes(searchQuery) ||
        person.company.toLowerCase().includes(searchQuery) ||
        person.skills.some((s) => s.toLowerCase().includes(searchQuery));

      const matchesDept =
        selectedDepartments.length === 0 || selectedDepartments.includes(person.department);

      const matchesYear =
        selectedYears.length === 0 || selectedYears.includes(person.year);

      const matchesIndustry =
        selectedIndustries.length === 0 || selectedIndustries.includes(person.industry);

      const matchesSkill =
        selectedSkills.length === 0 ||
        selectedSkills.some((skill) => person.skills.includes(skill));

      return matchesSearch && matchesDept && matchesYear && matchesIndustry && matchesSkill;
    }).sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return b.updatedAt - a.updatedAt;
    });
  }, [searchQuery, selectedDepartments, selectedYears, selectedIndustries, selectedSkills, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      {/* Header matching Dashboard.jsx */}
      <header className="border-b-2 border-black bg-white px-6 py-4 shadow-sm">
        <div className="flex w-full items-center justify-between px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss-600">
              Alumni Skill Tracer
            </p>
            <h1 className="font-display text-xl font-bold">Alumni Directory</h1>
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
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-12">
        {/* Left Filters Sidebar */}
        <aside className="self-start rounded-lg border-2 border-black bg-white p-5 shadow-sm lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Filters</h2>
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-moss-700 hover:underline"
            >
              Clear all
            </button>
          </div>

          {/* Department */}
          <div className="mt-5">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink/60">
              Department
            </p>
            <div className="space-y-2">
              {DEPARTMENTS.map((dept) => (
                <label key={dept} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedDepartments.includes(dept)}
                    onChange={() => toggleFilter(selectedDepartments, setSelectedDepartments, dept)}
                    className="h-4 w-4 rounded border-black accent-black"
                  />
                  <span>{dept}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Graduation Year */}
          <div className="mt-6">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink/60">
              Graduation Year
            </p>
            <div className="flex flex-wrap gap-2">
              {YEARS.map((year) => {
                const active = selectedYears.includes(year);
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => toggleFilter(selectedYears, setSelectedYears, year)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-slate-300 bg-slate-50 text-ink hover:border-black"
                    }`}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Industry */}
          <div className="mt-6">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink/60">
              Industry
            </p>
            <div className="space-y-2">
              {INDUSTRIES.map((industry) => (
                <label key={industry} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedIndustries.includes(industry)}
                    onChange={() => toggleFilter(selectedIndustries, setSelectedIndustries, industry)}
                    className="h-4 w-4 rounded border-black accent-black"
                  />
                  <span>{industry}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Skill */}
          <div className="mt-6">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink/60">
              Skill
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleFilter(selectedSkills, setSelectedSkills, skill)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-slate-300 bg-slate-50 text-ink hover:border-black"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Directory Content */}
        <section className="space-y-6 lg:col-span-9">
          {/* Search Bar matching Dashboard filter bar */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 rounded-lg border-2 border-black bg-white p-4 shadow-sm sm:flex-row sm:items-center"
          >
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search by name, job role, company or skill..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (e.target.value === "") setSearchQuery("");
                }}
              />
            </div>
            <Button type="submit" variant="primary" size="md">
              Search
            </Button>
          </form>

          {/* Count & Sort Bar */}
          <div className="flex items-center justify-between text-sm text-ink/70">
            <p className="font-medium">
              Showing <span className="font-bold text-moss-700">{filteredAlumni.length}</span> verified alumni
            </p>
            <div className="flex items-center gap-1.5">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cursor-pointer bg-transparent font-semibold text-black outline-none"
              >
                <option value="recent">Recently updated</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Alumni Cards Grid */}
          {filteredAlumni.length === 0 ? (
            <div className="rounded-lg border-2 border-black bg-white p-10 text-center text-sm text-ink/60 shadow-sm">
              No alumni match the selected filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredAlumni.map((person) => (
                <article
                  key={person.id}
                  className="flex flex-col justify-between rounded-lg border-2 border-black bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-black bg-slate-50 text-sm font-extrabold text-moss-700">
                        {person.initials}
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold leading-snug">
                          {person.name}
                        </h3>
                        <p className="text-sm text-ink/70">
                          {person.role} &middot; {person.company}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-ink/60">
                          {person.department} &middot; Batch {person.year}
                        </p>
                      </div>
                    </div>

                    {/* Skill Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {person.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-ink"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <Link
                      to={`/alumni/${person.id}`}
                      className="rounded-lg border-2 border-black bg-white py-2 text-center text-xs font-semibold text-black transition hover:bg-slate-50"
                    >
                      View profile
                    </Link>
                    <Link
                      to={`/questions?alumni=${person.id}`}
                      className="rounded-lg border-2 border-black bg-white py-2 text-center text-xs font-semibold text-black transition hover:bg-slate-50"
                    >
                      Ask a question
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}