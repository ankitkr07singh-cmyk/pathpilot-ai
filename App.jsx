const { useState } = React;

const INITIAL_PROFILE = {
  education: "B.Tech ECE, 2nd Year",
  interests: "Artificial Intelligence, Problem Solving",
  skills: "Python, Basic Mathematics, Git",
  careerGoal: "Not sure",
  hoursPerWeek: 10,
  timelineWeeks: 12
};

function App() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [plan, setPlan] = useState(() => generateCareerPlan(INITIAL_PROFILE));

  function handleGenerate(targetProfile = profile) {
    setPlan(generateCareerPlan(targetProfile));
  }

  function handleGoalSwitch(roleName) {
    const updated = { ...profile, careerGoal: roleName };
    setProfile(updated);
    setPlan(generateCareerPlan(updated));
  }

  function toggleMilestone(id) {
    if (!plan) return;
    setPlan({
      ...plan,
      roadmap: plan.roadmap.map((m) =>
        m.id === id ? { ...m, completed: !m.completed } : m
      )
    });
  }

  const completedMilestones = plan ? plan.roadmap.filter((m) => m.completed).length : 0;
  const progressPct =
    plan && plan.roadmap.length > 0
      ? Math.round((completedMilestones / plan.roadmap.length) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">PathPilot AI</h1>
            <p className="text-xs text-slate-400">
              Personalised Career Discovery, Skill-Gap & Roadmap MVP
            </p>
          </div>
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            Engine: {plan.source}
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-12">
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 lg:col-span-4">
          <h2 className="text-base font-semibold text-white">Student Profile</h2>

          <div>
            <label className="mb-1 block text-xs text-slate-400">Education & Year</label>
            <input
              type="text"
              value={profile.education}
              onChange={(e) => setProfile({ ...profile, education: e.target.value })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">Interests</label>
            <input
              type="text"
              value={profile.interests}
              onChange={(e) => setProfile({ ...profile, interests: e.target.value })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">
              Current Skills (comma-separated)
            </label>
            <input
              type="text"
              value={profile.skills}
              onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">Target Career Goal</label>
            <select
              value={profile.careerGoal}
              onChange={(e) => setProfile({ ...profile, careerGoal: e.target.value })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="Not sure">Not sure (Explore best matches)</option>
              <option value="AI/ML Engineer">AI/ML Engineer</option>
              <option value="Full Stack Developer">Full Stack Developer</option>
              <option value="Data Scientist">Data Scientist</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Hours / Week</label>
              <input
                type="number"
                min={2}
                max={40}
                value={profile.hoursPerWeek}
                onChange={(e) => setProfile({ ...profile, hoursPerWeek: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Timeline (Weeks)</label>
              <input
                type="number"
                min={4}
                max={24}
                value={profile.timelineWeeks}
                onChange={(e) => setProfile({ ...profile, timelineWeeks: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleGenerate(profile)}
            className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Generate Career Plan
          </button>
        </section>

        <section className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Recommended Career Paths</h2>
              <span className="text-xs text-slate-400">Click a role to switch focus</span>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {plan.recommendedRoles.map((item) => {
                const active = item.role === plan.selectedRole;
                return (
                  <button
                    type="button"
                    key={item.role}
                    onClick={() => handleGoalSwitch(item.role)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-indigo-500 bg-indigo-950/40"
                        : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">{item.role}</span>
                      <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-300">
                        {item.fitScore}% fit
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400">{item.summary}</p>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs leading-relaxed text-slate-300">
              <strong className="text-indigo-300">Suggested Next Step:</strong> {plan.nextStepNote}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <h3 className="text-sm font-semibold text-white">
                Skill Gap Analysis — {plan.selectedRole}
              </h3>
              <div className="mt-3">
                <p className="text-xs font-medium text-emerald-400">Matched Strengths</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {plan.matchedSkills.length ? (
                    plan.matchedSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300"
                      >
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">Starting from scratch</span>
                  )}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs font-medium text-amber-400">Skills to Develop</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {plan.skillGaps.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <h3 className="text-sm font-semibold text-white">Milestone Progress</h3>
              <p className="mt-1 text-xs text-slate-400">
                {completedMilestones} of {plan.roadmap.length} roadmap milestones completed
              </p>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
                <span>Milestone Completion</span>
                <span className="font-semibold text-indigo-300">{progressPct}%</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="mb-3 text-base font-semibold text-white">
              Personalised Learning Roadmap ({profile.timelineWeeks} Weeks)
            </h3>
            <div className="space-y-2.5">
              {plan.roadmap.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => toggleMilestone(item.id)}
                  className="flex w-full items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-left transition hover:border-slate-700"
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      item.completed
                        ? "bg-emerald-500 text-slate-950"
                        : "border border-slate-600 text-slate-400"
                    }`}
                  >
                    {item.completed ? "✓" : ""}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-xs font-medium text-indigo-300">
                        {item.phaseLabel}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          item.completed ? "line-through text-slate-500" : "text-white"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{item.action}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="mb-3 text-base font-semibold text-white">
              Recommended Portfolio Projects
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {plan.projects.map((proj) => (
                <div
                  key={proj.title}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white">{proj.title}</h4>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                      {proj.difficulty}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400">{proj.outcome}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);