import { useState, useMemo } from "react";
import AppHeader from "../../components/AppHeader";
import Button from "../../components/Button";
import Card from "../../components/Card";
import StatCard from "../../components/StatCard";

const ADMIN_NAV_ITEMS = [
  { to: "/admin/analytics", label: "Analytics" },
  { to: "/admin/skilldatabase", label: "Skill Database" },
  { to: "/admin/reports", label: "Reports" },
];

const INITIAL_CATEGORIES = [
  {
    name: "Frontend",
    skills: ["React.js", "TypeScript", "HTML / CSS", "Vue.js"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "PostgreSQL", "REST API design"],
  },
  {
    name: "Data & Cloud",
    skills: ["SQL", "Python", "Power BI", "AWS", "Docker", "CI/CD"],
  },
  {
    name: "Design",
    skills: ["Figma", "Prototyping", "User research"],
  },
];

const INITIAL_ALUMNI_SKILLS = [
  { id: "cs-1", name: "Tailwind CSS", addedBy: "Sita Maharjan", category: "Frontend" },
  { id: "cs-2", name: "Next.js", addedBy: "Anisha Karki", category: "Frontend" },
  { id: "cs-3", name: "Postman", addedBy: "Bikash Thapa", category: "Backend" },
];

const BASE_TOTAL_SKILLS = 64;
const BASE_PENDING_COUNT = 6;
const INITIAL_SKILL_COUNT = INITIAL_CATEGORIES.reduce(
  (sum, group) => sum + group.skills.length,
  0
);

export default function SkillDatabase() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [customSkills, setCustomSkills] = useState(INITIAL_ALUMNI_SKILLS);
  const [newSkill, setNewSkill] = useState("");
  const [error, setError] = useState("");

  const currentSkillCount = useMemo(
    () => categories.reduce((sum, group) => sum + group.skills.length, 0),
    [categories]
  );

  const totalSkillsDisplay = BASE_TOTAL_SKILLS + (currentSkillCount - INITIAL_SKILL_COUNT);
  const pendingDisplay = BASE_PENDING_COUNT + (customSkills.length - INITIAL_ALUMNI_SKILLS.length);

  function skillExists(name) {
    const target = name.trim().toLowerCase();
    return categories.some((group) =>
      group.skills.some((skill) => skill.toLowerCase() === target)
    );
  }

  function handleAddSkill(e) {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (!trimmed) {
      setError("Enter a skill name before adding.");
      return;
    }
    if (skillExists(trimmed)) {
      setError("That skill is already in the database.");
      return;
    }

    setCategories((prev) =>
      prev.map((group, idx) =>
        idx === 0 ? { ...group, skills: [...group.skills, trimmed] } : group
      )
    );
    setNewSkill("");
    setError("");
  }

  function handleRemoveSkill(categoryName, skillName) {
    setCategories((prev) =>
      prev.map((group) =>
        group.name === categoryName
          ? { ...group, skills: group.skills.filter((s) => s !== skillName) }
          : group
      )
    );
  }

  function handleKeepCustomSkill(item) {
    if (!skillExists(item.name)) {
      setCategories((prev) =>
        prev.map((group) =>
          group.name === item.category
            ? { ...group, skills: [...group.skills, item.name] }
            : group
        )
      );
    }
    setCustomSkills((prev) => prev.filter((skill) => skill.id !== item.id));
  }

  function handleDiscardCustomSkill(id) {
    setCustomSkills((prev) => prev.filter((skill) => skill.id !== id));
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      <AppHeader
        brand="Alumni Tracer"
        title="Skill Database"
        navItems={ADMIN_NAV_ITEMS}
        userName="Admin"
      />

      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* KPI Row */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          <StatCard
            label="Total skills"
            value={totalSkillsDisplay}
            subtitle="In the skill database"
          />
          <StatCard
            label="Most used skill"
            value="React.js"
            subtitle="Listed by 38 alumni"
          />
          <StatCard
            label="Added by alumni"
            value={pendingDisplay}
            subtitle="Custom skills to review"
          />
        </div>

        {/* Skill Database Card */}
        <Card
          title="Skill database"
          subtitle="Add or remove skills alumni can tag on their profiles"
        >
          <form
            onSubmit={handleAddSkill}
            className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start"
          >
            <div className="w-full sm:max-w-xs">
              <input
                type="text"
                placeholder="Add a new skill..."
                aria-label="Add a new skill"
                value={newSkill}
                onChange={(e) => {
                  setNewSkill(e.target.value);
                  if (error) setError("");
                }}
                className={`w-full rounded-lg border bg-surface px-3.5 py-2 text-sm text-ink outline-none transition placeholder:text-ink-muted/70 focus:border-ink focus:ring-2 focus:ring-ink/10 ${
                  error ? "border-clay" : "border-ink"
                }`}
              />
              {error && (
                <p className="mt-1.5 text-xs font-medium text-clay">{error}</p>
              )}
            </div>
            <Button type="submit" size="md" className="shrink-0">
              Add skill
            </Button>
          </form>

          <div className="space-y-5">
            {categories.map((group) => (
              <div key={group.name}>
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                  {group.name}
                </p>
                {group.skills.length === 0 ? (
                  <p className="text-xs text-ink-muted">
                    No skills in this category.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink"
                      >
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(group.name, skill)}
                          aria-label={`Remove ${skill}`}
                          className="cursor-pointer text-sm leading-none text-ink-muted transition hover:text-ink"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Skills Created by Alumni Card */}
        <Card
          title="Skills created by alumni"
          subtitle="Alumni can create their own skills. Keep the useful ones or remove duplicates."
        >
          {customSkills.length === 0 ? (
            <p className="rounded-lg bg-canvas px-4 py-6 text-center text-sm text-ink-muted">
              All custom skills have been reviewed.
            </p>
          ) : (
            <div className="space-y-3">
              {customSkills.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-canvas px-4 py-3"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="text-sm font-bold text-ink">
                      {item.name}
                    </span>
                    <span className="text-xs text-ink-muted">
                      Added by {item.addedBy}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleKeepCustomSkill(item)}
                    >
                      Keep
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleDiscardCustomSkill(item.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
