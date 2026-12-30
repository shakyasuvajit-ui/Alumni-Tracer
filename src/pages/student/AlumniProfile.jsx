import { useState } from "react";
import { Link } from "react-router-dom";
import AppHeader from "../../components/AppHeader";
import Button from "../../components/Button";

const STUDENT_NAV_ITEMS = [
  { to: "/student/dashboard", label: "Dashboard" },
  { to: "/student/alumnidirectory", label: "Alumni Directory" },
  { to: "/student/careerpaths", label: "Career Paths" },
  { to: "/student/questions", label: "Q&A" },
];

export default function AlumniProfile() {
  const [showQuestion, setShowQuestion] = useState(false);
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");

  const skills = [
    { name: "React.js", level: "Expert", value: "100%" },
    { name: "TypeScript", level: "Intermediate", value: "66%" },
    { name: "Figma", level: "Intermediate", value: "66%" },
    { name: "Node.js", level: "Beginner", value: "33%" },
    { name: "Git", level: "Expert", value: "100%" },
  ];

  const career = [
    {
      title: "Frontend Engineer",
      company: "Himalayan Tech",
      date: "Jan 2024 – Present",
      tag: "Current",
    },
    {
      title: "Junior Web Developer",
      company: "Patan Softworks",
      date: "Jun 2023 – Dec 2023",
    },
    {
      title: "Software Intern",
      company: "Everest Pay",
      date: "Jan 2023 – May 2023",
    },
    {
      title: "BTech Ed in IT",
      company: "Kathmandu University",
      date: "2019 – 2023",
      tag: "Education",
    },
  ];

  function handleSubmit(e) {
    e.preventDefault();

    if (!question.trim()) {
      setMessage("Please write a question first.");
      return;
    }

    setMessage("Your question has been added successfully.");
    setQuestion("");
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <AppHeader
        brand="Alumni Tracer"
        title="Alumni Profile"
        navItems={STUDENT_NAV_ITEMS}
        userName="John Doe"
      />

      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        <Link
          to="/student/alumnidirectory"
          className="inline-block text-sm font-medium text-ink-muted hover:text-ink"
        >
          ← Back to Alumni Directory
        </Link>

        {/* Basic Information */}
        <section className="flex flex-col justify-between gap-5 rounded-lg border-2 border-ink bg-surface p-6 sm:flex-row sm:items-center">

          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-ink text-2xl font-bold text-white">
              JD
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-ink">John Doe</h2>
              <p className="text-ink-muted">Frontend Engineer</p>
              <p className="text-sm text-ink-muted">
                Kathmandu University | Batch 2023
              </p>
              <p className="mt-1 text-sm font-medium text-green-700">
                ● Employed
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => setShowQuestion(!showQuestion)}
          >
            Ask a Question
          </Button>
        </section>

        {/* Question Form */}
        {showQuestion && (
          <section className="rounded-lg border-2 border-ink bg-surface p-6">
            <h2 className="mb-3 font-display text-lg font-bold text-ink">
              Ask John a Question
            </h2>

            <form onSubmit={handleSubmit}>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Write your question here..."
                className="w-full rounded-lg border border-line bg-surface p-3 text-sm text-ink outline-none placeholder:text-ink-muted/70 focus:border-ink focus:ring-2 focus:ring-ink/10"
                rows="4"
              />

              <Button type="submit" className="mt-3">
                Submit Question
              </Button>

              {message && (
                <p className="mt-3 text-sm text-green-700">{message}</p>
              )}
            </form>
          </section>
        )}

        {/* About */}
        <section className="rounded-lg border-2 border-ink bg-surface p-6">
          <h2 className="mb-3 font-display text-xl font-bold text-ink">About</h2>
          <p className="text-ink-muted">
            I am a Frontend Engineer passionate about building
            user-friendly web applications. I graduated from
            Kathmandu University in 2023 and currently work
            at Himalayan Tech.
          </p>
        </section>

        {/* Skills */}
        <section className="rounded-lg border-2 border-ink bg-surface p-6">
          <h2 className="mb-5 font-display text-xl font-bold text-ink">Skills & Expertise</h2>

          <div className="space-y-5">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold text-ink">{skill.name}</span>
                  <span className="text-ink-muted">{skill.level}</span>
                </div>

                <div className="h-2.5 rounded-full border border-line bg-subtle">
                  <div
                    className="h-full rounded-full bg-ink"
                    style={{ width: skill.value }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Career History */}
        <section className="rounded-lg border-2 border-ink bg-surface p-6">
          <h2 className="mb-5 font-display text-xl font-bold text-ink">Career & Education</h2>

          <div className="space-y-6">
            {career.map((item, index) => (
              <div
                key={index}
                className="border-l-2 border-ink pl-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-ink">{item.title}</h3>

                  {item.tag && (
                    <span className="rounded-full bg-subtle px-2.5 py-0.5 text-xs font-medium text-ink">
                      {item.tag}
                    </span>
                  )}
                </div>

                <p className="text-ink-muted">{item.company}</p>
                <p className="text-sm text-ink-muted">{item.date}</p>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}