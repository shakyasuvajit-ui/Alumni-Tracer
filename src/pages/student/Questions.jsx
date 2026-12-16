import { useState, useEffect, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../../components/Button";

const STORAGE_KEY = "alumni_tracer_questions";

const FIELDS = [
  "Software Development",
  "Data",
  "UI/UX",
  "Cloud & DevOps",
  "Higher Studies",
];

const INITIAL_QUESTIONS = [
  {
    id: "q1",
    field: "Software Development",
    question: "What should I learn before campus placements?",
    askedBy: "Nabin P.",
    isMine: false,
    createdAt: "2 days ago",
    answers: [
      {
        id: "a1",
        initials: "AK",
        author: "Anisha Karki",
        role: "Full-stack Developer",
        text: "Start with SQL and one backend framework. Most interviews I sat in asked for database basics and a small project walkthrough.",
      },
      {
        id: "a2",
        initials: "SM",
        author: "Sita Maharjan",
        role: "Frontend Engineer",
        text: "Build and deploy one real project. Having a live link to show made the technical rounds much easier.",
      },
    ],
  },
  {
    id: "q2",
    field: "Data",
    question: "Is a master’s degree worth it for data roles?",
    askedBy: "Mira T.",
    isMine: false,
    createdAt: "4 days ago",
    answers: [
      {
        id: "a3",
        initials: "RS",
        author: "Rohan Shrestha",
        role: "Data Analyst",
        text: "For data analyst roles, strong SQL, Python, and domain projects matter far more than a master's right after undergrad.",
      },
      {
        id: "a4",
        initials: "SA",
        author: "Sandesh Adhikari",
        role: "MSc Data Science",
        text: "If you want to pivot into research-heavy ML engineering, a master's opens doors—otherwise get 1–2 years of industry experience first.",
      },
      {
        id: "a5",
        initials: "BT",
        author: "Bikash Thapa",
        role: "DevOps Engineer",
        text: "Focus on building end-to-end data pipelines first; companies value practical execution.",
      },
    ],
  },
  {
    id: "q3",
    field: "UI/UX",
    question: "How important are internships for design roles?",
    askedBy: "Kiran S.",
    isMine: false,
    createdAt: "1 week ago",
    answers: [
      {
        id: "a6",
        initials: "PG",
        author: "Pooja Gurung",
        role: "UI/UX Designer",
        text: "Very important. Even a 2-month startup internship gives you real product constraints to talk about in portfolio reviews.",
      },
    ],
  },
];

export default function Questions() {
  const [questions, setQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_QUESTIONS;
    } catch {
      return INITIAL_QUESTIONS;
    }
  });

  const [field, setField] = useState("Software Development");
  const [questionText, setQuestionText] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // "all" | "answered" | "mine"
  const [expandedIds, setExpandedIds] = useState(["q1"]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  }, [questions]);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "border-b-2 border-black pb-1 font-semibold text-black"
      : "pb-1 text-neutral-500 hover:text-black";

  function handlePostQuestion(e) {
    e.preventDefault();
    if (!questionText.trim()) {
      setError("Please enter your question before posting.");
      return;
    }

    const newQuestion = {
      id: `q-${Date.now()}`,
      field,
      question: questionText.trim(),
      askedBy: "John Doe",
      isMine: true,
      createdAt: "Just now",
      answers: [],
    };

    setQuestions((prev) => [newQuestion, ...prev]);
    setExpandedIds((prev) => [newQuestion.id, ...prev]);
    setQuestionText("");
    setError("");
  }

  function toggleExpand(id) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const totalCount = questions.length;
  const answeredCount = questions.filter((q) => q.answers.length > 0).length;

  const filteredQuestions = useMemo(() => {
    if (activeTab === "answered") {
      return questions.filter((q) => q.answers.length > 0);
    }
    if (activeTab === "mine") {
      return questions.filter((q) => q.isMine);
    }
    return questions;
  }, [questions, activeTab]);

  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      {/* Header */}
      <header className="border-b-2 border-black bg-white px-6 py-4 shadow-sm">
        <div className="flex w-full items-center justify-between px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss-600">
              Alumni Skill Tracer
            </p>
            <h1 className="font-display text-xl font-bold">
              Questions &amp; Answers
            </h1>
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
        {/* Left: Ask a Question Form */}
        <aside className="self-start rounded-lg border-2 border-black bg-white p-6 shadow-sm lg:col-span-4">
          <h2 className="font-display text-lg font-bold">Ask a question</h2>
          <p className="mt-1 text-xs text-ink/60">
            Matched alumni in the field you choose can answer
          </p>

          <form onSubmit={handlePostQuestion} className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink/60">
                Field
              </label>
              <select
                value={field}
                onChange={(e) => setField(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-black"
              >
                {FIELDS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink/60">
                Your question
              </label>
              <textarea
                rows={4}
                value={questionText}
                onChange={(e) => {
                  setQuestionText(e.target.value);
                  if (error) setError("");
                }}
                placeholder="How did you prepare for your first backend interview?"
                className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-ink outline-none placeholder:text-neutral-400 focus:border-black"
              />
              {error && (
                <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
              )}
            </div>

            <div className="rounded-lg bg-slate-100 p-3.5 text-xs leading-relaxed text-ink/65">
              Alumni working in this field will be notified. Answers appear below your question.
            </div>

            <Button type="submit" variant="primary" size="md" className="w-full">
              Post question
            </Button>
          </form>
        </aside>

        {/* Right: Question Feed */}
        <section className="space-y-5 lg:col-span-8">
          {/* Filter Tabs & Stats */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All questions" },
                { key: "answered", label: "Answered" },
                { key: "mine", label: "My questions" },
              ].map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-slate-300 bg-white text-ink hover:border-black"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-ink/60">
              {totalCount} questions &middot; {answeredCount} answered
            </p>
          </div>

          {/* Question Cards */}
          {filteredQuestions.length === 0 ? (
            <div className="rounded-lg border-2 border-black bg-white p-10 text-center text-sm text-ink/60 shadow-sm">
              No questions found in this tab.
            </div>
          ) : (
            <div className="space-y-5">
              {filteredQuestions.map((item) => {
                const isExpanded = expandedIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="rounded-lg border-2 border-black bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-base font-bold text-ink">
                          {item.question}
                        </h3>
                        <p className="mt-1 text-xs text-ink/55">
                          Asked by {item.askedBy} &middot; {item.createdAt}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-ink/75">
                        {item.field}
                      </span>
                    </div>

                    {/* Answers Section */}
                    {item.answers.length === 0 ? (
                      <p className="mt-4 text-xs font-medium text-ink/50">
                        Awaiting alumni response...
                      </p>
                    ) : isExpanded ? (
                      <div className="mt-4 space-y-3">
                        {item.answers.map((ans) => (
                          <div
                            key={ans.id}
                            className="rounded-xl bg-slate-50 p-4"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black bg-white text-xs font-bold">
                                {ans.initials}
                              </div>
                              <p className="text-xs font-bold text-ink">
                                {ans.author}{" "}
                                <span className="font-medium text-ink/60">
                                  &middot; {ans.role}
                                </span>
                              </p>
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                              {ans.text}
                            </p>
                          </div>
                        ))}

                        {item.id !== "q1" && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(item.id)}
                            className="text-xs font-semibold text-moss-700 hover:underline"
                          >
                            Hide answers
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.id)}
                        className="mt-4 text-xs font-semibold text-ink/70 hover:text-black hover:underline"
                      >
                        {item.answers.length} answers
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}