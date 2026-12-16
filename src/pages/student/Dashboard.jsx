import { useState } from "react";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { Link } from "react-router-dom";


export default function Dashboard() {
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-screen text-ink bg-slate-50">
      <header className="border-b-2 border-black bg-white px-6 py-4 shadow-sm">
        <div className="flex w-full items-center justify-between px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18cm] text-moss-600">Alumni Skill Tracer</p>
            <h1 className="text-xl font-bold font-display"> Dashboard</h1>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#" className="font-medium underline underline-offset-6">Dashboard</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Alumni Directory</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Career Paths</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Q&A</a>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-moss-700 font-medium text-ink/70">John Doe</span>
            <Link to="/signup" className="font-semibold text-sm hover:underline">Sign out</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-screen-2xl px-6 py-8 space-y-8 bg-slate-50">
        <div className="flex justify-between items-center bg-white p-4 rounded-lg border-2 border-black">
          <div className="w-72">
            <Input
              type="text"
              placeholder="Search skills, industries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="primary" size="md">Filter Results</Button>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
          <div className="rounded-lg border-2 border-black bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-ink/60">Total Tracked</p>
            <p className="mt-2 text-3xl font-extrabold text-moss-700">69</p>
          </div>

          <div className="rounded-lg border-2 border-black bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-ink/60">Top Skill</p>
            <p className="mt-2 text-2xl font-extrabold">React.js</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-lg border-2 border-black bg-white p-6 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold font-display">Top In-demand Alumni skills</h2>
              <p className="text-sm text-ink/60">Based on verified alumni profiles</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span>React.js & Frontend</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Node.js & Backend</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Data Science</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Cloud & DevOps</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>UI/UX Design</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border-2 border-black bg-white p-6 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold font-display">Top Career Sectors</h2>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span>Financial Technology/Banking</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Healthcare</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>E-Commerce & Retail</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>SaaS & Enterprise software</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-lg border-2 border-black bg-white p-6 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold font-display">Where BTech Ed alumni ended up</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span>Software Development</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Higher Studies</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Data Roles</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Teaching & Education</span>
                </div>
                <div className="h-3 w-full rounded-full bg-black border border-slate-300"></div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border-2 border-black bg-white p-6 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold font-display">Latest tips from Alumni</h2>
            </div>
            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 p-5">
                <p className="text-base font-medium text-slate-900">
                  “Intern early. It changed my first offer.”
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Sita Maharjan · Frontend Engineer
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-5">
                <p className="text-base font-medium text-slate-900">
                  “Learn SQL before placements.”
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Rohan Shrestha · Data Analyst
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-5">
                <p className="text-base font-medium text-slate-900">
                  “Build one real project, not five tutorials.”
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Anisha Karki · Full-stack Developer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}