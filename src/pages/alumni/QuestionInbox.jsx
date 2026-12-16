import { useState, useEffect, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../../components/Button";

const STORAGE_KEY = "alumni_tracer_questions";

const FIELDS = [
  "All fields",
  "Software Development",
  "Data",
  "UI/UX",
  "Cloud & DevOps",
  "Higher Studies",
];

// Current logged-in alumni profile placeholder
const CURRENT_ALUMNI = {
  initials: "AK",
  name: "Anisha Karki",
  role: "Full-stack Developer",
  field: "Software Development",
};

export default function QuestionInbox() {
  const [questions, setQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [statusFilter, setStatusFilter] = useState("unanswered"); // "unanswered" | "all"
  const [fieldFilter, setFieldFilter] = useState("All fields");
  const [draftReplies, setDraftReplies] = useState({});

  // Sync if student posts in another tab
  useEffect(() => {
    function handleStorage(e) {
      if (e.key === STORAGE_KEY && e.newValue) {
        setQuestions(JSON.parse(e.newValue));
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (questions.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
    }
  }, [questions]);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "border-b-2 border-black pb-1 font-semibold text-black"
      : "pb-1 text-neutral-500 hover:text-black";

  function handleReplySubmit(e, questionId) {
    e.preventDefault();
    const replyText = (draftReplies[questionId] || "").trim();
    if (!replyText) return;

    const newAnswer = {
      id: `a-${Date.now()}`,
      initials: CURRENT_ALUMNI.initials,
      author: CURRENT_ALUMNI.name,
      role: CURRENT_ALUMNI.role,
      text: replyText,
    };

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId ? { ...q, answers: [...q.answers, newAnswer] } : q
      )
    );

    setDraftReplies((prev) => ({ ...prev, [questionId]: "" }));
  }

  const unansweredCount = questions.filter((q) => q.answers.length === 0).length;

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchesStatus =
        statusFilter === "all" || q.answers.length === 0;
      const matchesField =
        fieldFilter === "All fields" || q.field === fieldFilter;
      return matchesStatus && matchesField;
    });
  }, [questions, statusFilter, fieldFilter]);

  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      {/* Alumni Header */}
      <header className="border-b-2 border-black bg-white px-6 py-4 shadow-sm">
        <div className="flex w-full items-center justify-between px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss-600">
              Alumni Skill Tracer
            </p>
            <h1 className="font-display text-xl font-bold">Question Inbox</h1>
          </div>

          <nav className="flex items-center gap-6 text-sm">
            <NavLink to="/alumni/profile" className={navLinkClass}>
              My Profile
            </NavLink>
            <NavLink to="/alumni/inbox" className={navLinkClass}>
              Question Inbox
              {unansweredCount > 0 && (
                <span className="ml-2 rounded-full bg-black px-2 py-0.5 text-[11px] font-bold text-white">
                  {unansweredCount}
                </span>
              )}
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <span className="font-medium text-moss-700">
              {CURRENT_ALUMNI.name}
            </span>
            <Link to="/signup" className="text-sm font-semibold hover:underline">
              Sign out
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-12">
        {/* Left Sidebar: Inbox Summary & Field Filter */}
        <aside className="self-start rounded-lg border-2 border-black bg-white p-6 shadow-sm lg:col-span-4">
          <h2 className="font-display text-lg font-bold">Mentor Inbox</h2>
          <p className="mt-1 text-xs text-ink/60">
            Help students by sharing insights from your career path
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-100 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink/60">
                Needs Reply
              </p>
              <p className="mt-1 text-2xl font-extrabold text-moss-700">
                {unansweredCount}
              </p>
            </div>
            <div className="rounded-lg bg-slate-100 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink/60">
                Total Questions
              </p>
              <p className="mt-1 text-2xl font-extrabold">{questions.length}</p>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink/60">
              Filter by Field
            </label>
            <div className="flex flex-wrap gap-2">
              {FIELDS.map((field) => {
                const active = fieldFilter === field;
                return (
                  <button
                    key={field}
                    type="button"
                    onClick={() => setFieldFilter(field)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-slate-300 bg-slate-50 text-ink hover:border-black"
                    }`}
                  >
                    {field}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right: Incoming Student Questions */}
        <section className="space-y-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {[
                { key: "unanswered", label: `Needs reply (${unansweredCount})` },
                { key: "all", label: "All questions" },
              ].map((tab) => {
                const active = statusFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStatusFilter(tab.key)}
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
              Showing {filteredQuestions.length} questions
            </p>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-lg border-2 border-black bg-white p-10 text-center text-sm text-ink/60 shadow-sm">
              {statusFilter === "unanswered"
                ? "All caught up! No unanswered student questions right now."
                : "No questions match the selected field."}
            </div>
          ) : (
            <div className="space-y-5">
              {filteredQuestions.map((item) => (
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

                  {/* Existing Answers */}
                  {item.answers.length > 0 && (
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
                    </div>
                  )}

                  {/* Alumni Reply Form */}
                  <form
                    onSubmit={(e) => handleReplySubmit(e, item.id)}
                    className="mt-4 space-y-3 border-t border-slate-200 pt-4"
                  >
                    <textarea
                      rows={2}
                      value={draftReplies[item.id] || ""}
                      onChange={(e) =>
                        setDraftReplies((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      placeholder="Write your advice or answer for this student..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-ink outline-none placeholder:text-neutral-400 focus:border-black"
                    />
                    <div className="flex justify-end">
                      <Button type="submit" variant="primary" size="md">
                        Post answer
                      </Button>
                    </div>
                  </form>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}