import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";

export default function MyProfile() {

  const [name, setName] = useState("Sita Maharjan");
  const [year, setYear] = useState("2023");
  const [department, setDepartment] = useState("BTech Ed in IT");
  const [company, setCompany] = useState("Himalayan Tech");
  const [jobTitle, setJobTitle] = useState("Frontend Engineer");
  const [industry, setIndustry] = useState("SaaS & Enterprise software");

  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState("Expert");

  const [skills, setSkills] = useState([
    { name: "React.js", level: "Expert" },
    { name: "TypeScript", level: "Intermediate" },
    { name: "Figma", level: "Intermediate" },
    { name: "Node.js", level: "Beginner" },
    { name: "Git", level: "Expert" }
  ]);

  const [jobs, setJobs] = useState([
    {
      company: "Patan Softworks",
      title: "Junior Web Developer",
      dates: "Jun 2023 – Dec 2023"
    },
    {
      company: "Everest Pay",
      title: "Software Intern",
      dates: "Jan 2023 – May 2023"
    }
  ]);

  const [newCompany, setNewCompany] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newDates, setNewDates] = useState("");

  const [tip, setTip] = useState(
    "Intern early. It changed my first offer."
  );

  const [questions] = useState([
    "What should I learn before campus placements?",
    "Is TypeScript worth learning early?"
  ]);

  const [answer, setAnswer] = useState("");

  // Add a new skill
  const addSkill = () => {
    if (skillName.trim() === "") {
      alert("Please enter a skill name.");
      return;
    }

    const alreadyExists = skills.some(
      (skill) => skill.name.toLowerCase() === skillName.trim().toLowerCase()
    );

    if (alreadyExists) {
      alert("This skill is already added.");
      return;
    }

    setSkills([
      ...skills,
      { name: skillName, level: skillLevel }
    ]);

    setSkillName("");
  };

  // Remove a skill
  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  // Add a new job
  const addJob = () => {
    if (!newCompany.trim() || !newTitle.trim() || !newDates.trim()) {
      alert("Please fill in all job details.");
      return;
    }

    setJobs([
      ...jobs,
      {
        company: newCompany,
        title: newTitle,
        dates: newDates
      }
    ]);

    setNewCompany("");
    setNewTitle("");
    setNewDates("");
  };

  // Save profile information
  const saveProfile = () => {
    alert("Your profile changes have been saved!");
  };

  // Reset profile information
  const cancelChanges = () => {
    setName("Sita Maharjan");
    setYear("2023");
    setDepartment("BTech Ed in IT");
    setCompany("Himalayan Tech");
    setJobTitle("Frontend Engineer");
    setIndustry("SaaS & Enterprise software");
    setTip("Intern early. It changed my first offer.");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-ink">

      {/* Navigation Bar */}
      <header className="border-b-2 border-black bg-white px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-moss-600">
              Alumni Tracer
            </p>
            <h1 className="text-xl font-bold">My Profile</h1>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-sm">
            <Link
              to="/my-profile"
              className="font-semibold underline underline-offset-4"
            >
              My Profile
            </Link>

            <a href="#questions" className="text-gray-500 hover:text-black">
              Q&A Inbox
            </a>

            <a href="#tips" className="text-gray-500 hover:text-black">
              Update Reminders
            </a>
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <span className="font-medium">{name}</span>
            <Link to="/login" className="hover:underline">
              Sign out
            </Link>
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-5 py-7">

        {/* Verification Section */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border-2 border-black bg-white p-4">

          <div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              ● Verified
            </span>

            <p className="mt-2 text-sm font-semibold">
              Your profile is verified
            </p>

            <p className="text-xs text-gray-500">
              Email verified and approved by admin. Last updated 12 Oct 2026.
              Keep your career details current.
            </p>
          </div>

          <Link to="/alumni-profile">
            <Button variant="outline" size="sm">
              Preview public profile
            </Button>
          </Link>

        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Basic Information */}
          <section className="rounded-lg border-2 border-black bg-white p-5">

            <h2 className="font-bold">Basic information</h2>
            <p className="mb-4 text-xs text-gray-500">
              Shown on your public alumni profile
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <Input
                label="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <Input
                label="Graduation year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />

              <Input
                label="Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />

              <Input
                label="Current company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />

              <Input
                label="Job title"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />

              <Input
                label="Industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
              />

            </div>

            <div className="mt-5 flex gap-3">
              <Button onClick={saveProfile}>
                Save changes
              </Button>

              <Button variant="outline" onClick={cancelChanges}>
                Cancel
              </Button>
            </div>

          </section>

          {/* Skills Section */}
          <section className="rounded-lg border-2 border-black bg-white p-5">

            <h2 className="font-bold">Skills</h2>
            <p className="mb-4 text-xs text-gray-500">
              Pick from the skill database or create your own
            </p>

            <div className="flex gap-2">

              <input
                type="text"
                placeholder="Search or create a skill..."
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
              />

              <Button onClick={addSkill} size="sm">
                Add
              </Button>

            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-500">
              Level for new skill
            </p>

            <div className="mt-2 grid grid-cols-3 overflow-hidden rounded-lg border border-gray-300 text-xs">

              {["Beginner", "Intermediate", "Expert"].map((level) => (
                <button
                  key={level}
                  onClick={() => setSkillLevel(level)}
                  className={`p-2 ${
                    skillLevel === level
                      ? "bg-black text-white"
                      : "bg-white text-gray-600"
                  }`}
                >
                  {level}
                </button>
              ))}

            </div>

            <div className="mt-4 space-y-3">

              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-gray-300 p-3"
                >

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold">
                      {skill.name}
                    </span>

                    <span className="rounded-full border border-gray-300 px-2 py-1 text-xs">
                      {skill.level}
                    </span>
                  </div>

                  <button
                    onClick={() => removeSkill(index)}
                    className="text-gray-500 hover:text-red-600"
                    title="Remove skill"
                  >
                    ×
                  </button>

                </div>
              ))}

            </div>

          </section>

          {/* Career Progression */}
          <section className="rounded-lg border-2 border-black bg-white p-5">

            <h2 className="font-bold">Career progression</h2>
            <p className="mb-4 text-xs text-gray-500">
              Add previous jobs with company, title and dates
            </p>

            <div className="space-y-3">

              {jobs.map((job, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3"
                >

                  <div>
                    <p className="text-sm font-semibold">{job.title}</p>
                    <p className="text-xs text-gray-600">
                      {job.company} · {job.dates}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      setJobs(jobs.filter((_, i) => i !== index))
                    }
                    className="text-xs text-gray-500 hover:text-red-600"
                  >
                    Remove
                  </button>

                </div>
              ))}

            </div>

            {/* Add New Job */}
            <div className="mt-4 rounded-lg border border-dashed border-gray-400 p-3">

              <p className="mb-3 text-xs font-medium text-gray-600">
                Add a new job
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">

                <input
                  type="text"
                  placeholder="Company name"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="min-w-0 rounded-lg border border-gray-300 px-2 py-2 text-xs"
                />

                <input
                  type="text"
                  placeholder="Job title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="min-w-0 rounded-lg border border-gray-300 px-2 py-2 text-xs"
                />

                <input
                  type="text"
                  placeholder="MMM YYYY – MMM YYYY"
                  value={newDates}
                  onChange={(e) => setNewDates(e.target.value)}
                  className="min-w-0 rounded-lg border border-gray-300 px-2 py-2 text-xs"
                />

              </div>

              <Button
                size="sm"
                className="mt-3"
                onClick={addJob}
              >
                + Add job
              </Button>

            </div>

          </section>

          {/* Alumni Notes and Tips */}
          <section
            id="tips"
            className="rounded-lg border-2 border-black bg-white p-5"
          >

            <h2 className="font-bold">Alumni notes / tips</h2>
            <p className="mb-4 text-xs text-gray-500">
              One short piece of advice for students
            </p>

            <label className="text-sm font-medium">
              Your tip
            </label>

            <textarea
              value={tip}
              onChange={(e) => setTip(e.target.value)}
              maxLength={140}
              rows="4"
              className="mt-2 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-black"
            />

            <p className="mt-2 text-xs text-gray-500">
              {tip.length} / 140 characters
            </p>

          </section>

          {/* Q&A Inbox */}
          <section
            id="questions"
            className="rounded-lg border-2 border-black bg-white p-5 lg:col-start-2"
          >

            <h2 className="font-bold">Q&A inbox</h2>
            <p className="mb-4 text-xs text-gray-500">
              Students asking in your field
            </p>

            <div className="space-y-3">

              {questions.map((question, index) => (
                <div
                  key={index}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 p-3"
                >

                  <p className="text-xs font-medium">
                    {question}
                  </p>

                  <Button
                    size="sm"
                    onClick={() => {
                      const reply = window.prompt("Write your answer:");
                      if (reply && reply.trim()) {
                        alert("Your answer has been submitted!");
                      }
                    }}
                  >
                    Answer
                  </Button>

                </div>
              ))}

            </div>
            </section>
           </div>
        </main>
    </div>
  );
}