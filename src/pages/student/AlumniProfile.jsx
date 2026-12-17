import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function AlumniProfile() {
  const [showQuestion, setShowQuestion] = useState(false);
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "border-b-2 border-black pb-1 font-semibold text-black"
      : "pb-1 text-neutral-500 hover:text-black";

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
    <div className="min-h-screen bg-slate-100 text-gray-900">

      {/* Navigation */}
      <header className="border-b-2 border-black bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-xs font-bold uppercase tracking-widest">
              Alumni Tracer
            </p>
            <h1 className="text-xl font-bold">Alumni Profile</h1>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-sm">
            <NavLink to="/student/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>

            <NavLink to="/student/alumnidirectory" className={navLinkClass}>
              Alumni Directory
            </NavLink>

            <NavLink to="/student/careerpaths" className={navLinkClass}>
              Career Paths
            </NavLink>

            <NavLink to="/student/questions" className={navLinkClass}>
              Q&A
            </NavLink>
          </nav>

          <div className="flex items-center gap-4 text-sm">
            <span className="font-medium">John Doe</span>
            <Link to="/login" className="hover:underline">
              Sign out
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-5 px-5 py-6">

        <Link
          to="/student/alumnidirectory"
          className="inline-block text-sm text-gray-600 hover:text-black"
        >
          ← Back to Alumni Directory
        </Link>

        {/* Basic Information */}
        <section className="flex flex-col justify-between gap-5 rounded-lg border-2 border-black bg-white p-6 sm:flex-row sm:items-center">

          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-800 text-2xl font-bold text-white">
              JD
            </div>

            <div>
              <h2 className="text-2xl font-bold">John Doe</h2>
              <p className="text-gray-600">Frontend Engineer</p>
              <p className="text-sm text-gray-500">
                Kathmandu University | Batch 2023
              </p>
              <p className="mt-1 text-sm font-medium text-green-700">
                ● Employed
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowQuestion(!showQuestion)}
            className="rounded-md border-2 border-black px-5 py-2 font-semibold hover:bg-black hover:text-white"
          >
            Ask a Question
          </button>
        </section>

        {/* Question Form */}
        {showQuestion && (
          <section className="rounded-lg border-2 border-black bg-white p-6">
            <h2 className="mb-3 text-lg font-bold">
              Ask John a Question
            </h2>

            <form onSubmit={handleSubmit}>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Write your question here..."
                className="w-full rounded-md border border-gray-400 p-3"
                rows="4"
              />

              <button
                type="submit"
                className="mt-3 rounded-md bg-black px-5 py-2 text-white hover:bg-gray-700"
              >
                Submit Question
              </button>

              {message && (
                <p className="mt-3 text-sm text-green-700">{message}</p>
              )}
            </form>
          </section>
        )}

        {/* About */}
        <section className="rounded-lg border-2 border-black bg-white p-6">
          <h2 className="mb-3 text-xl font-bold">About</h2>
          <p className="text-gray-600">
            I am a Frontend Engineer passionate about building
            user-friendly web applications. I graduated from
            Kathmandu University in 2023 and currently work
            at Himalayan Tech.
          </p>
        </section>

        {/* Skills */}
        <section className="rounded-lg border-2 border-black bg-white p-6">
          <h2 className="mb-5 text-xl font-bold">Skills & Expertise</h2>

          <div className="space-y-5">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold">{skill.name}</span>
                  <span className="text-gray-500">{skill.level}</span>
                </div>

                <div className="h-2 rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-black"
                    style={{ width: skill.value }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Career History */}
        <section className="rounded-lg border-2 border-black bg-white p-6">
          <h2 className="mb-5 text-xl font-bold">Career & Education</h2>

          <div className="space-y-6">
            {career.map((item, index) => (
              <div
                key={index}
                className="border-l-2 border-black pl-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold">{item.title}</h3>

                  {item.tag && (
                    <span className="rounded bg-gray-200 px-2 py-1 text-xs">
                      {item.tag}
                    </span>
                  )}
                </div>

                <p className="text-gray-600">{item.company}</p>
                <p className="text-sm text-gray-500">{item.date}</p>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}