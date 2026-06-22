import { AppShell } from "@/components/app-shell";
import { getDashboardOverview } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const overview = await getDashboardOverview();
  const successRate = Math.round(overview.summary.success_rate * 100);

  return (
    <AppShell title="Candidate dashboard" subtitle="Track resume quality, AI matches, and application performance in one place." active="/dashboard">
      <div className="space-y-6">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {overview.stats.map((stat) => (
            <article key={stat.label} className="glass-panel-strong rounded-[28px] p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              <p className="mt-3 text-4xl font-semibold text-foreground">{stat.value}</p>
              <p className="mt-2 text-sm text-sky-600 dark:text-sky-400">{stat.change}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <article className="glass-panel-strong rounded-[32px] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Resume status</p>
                <h2 className="mt-2 text-2xl font-semibold">Profile readiness score</h2>
              </div>
              <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-sky-500">
                <p className="text-3xl font-semibold">{successRate}%</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {[
                ["Skills extraction", overview.resume.technical_skills.length * 12],
                ["Experience parsing", overview.resume.experience.length * 42],
                ["Languages coverage", overview.resume.languages.length * 32],
                ["Location fit", 88],
              ].map(([label, value]) => (
                <div key={label as string}>
                  <div className="mb-2 flex justify-between text-sm text-slate-600 dark:text-slate-300">
                    <span>{label as string}</span>
                    <span>{value as number}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-200/80 dark:bg-slate-800">
                    <div className="h-3 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="glass-panel-strong rounded-[32px] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Candidate profile</p>
            <h2 className="mt-2 text-2xl font-semibold">AutoPostule AI extracted</h2>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
                <dt className="text-sm text-slate-500 dark:text-slate-400">Education</dt>
                <dd className="mt-2 font-semibold text-foreground">{overview.resume.education}</dd>
              </div>
              <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
                <dt className="text-sm text-slate-500 dark:text-slate-400">Location</dt>
                <dd className="mt-2 font-semibold text-foreground">{overview.resume.location}</dd>
              </div>
              <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
                <dt className="text-sm text-slate-500 dark:text-slate-400">Seniority</dt>
                <dd className="mt-2 font-semibold text-foreground">{overview.resume.seniority}</dd>
              </div>
              <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
                <dt className="text-sm text-slate-500 dark:text-slate-400">Languages</dt>
                <dd className="mt-2 font-semibold text-foreground">{overview.resume.languages.join(" · ")}</dd>
              </div>
            </dl>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="glass-panel-strong rounded-[32px] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Skills</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {overview.resume.technical_skills.map((skill) => (
                <span key={skill} className="rounded-full bg-sky-500/10 px-3 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
                  {skill}
                </span>
              ))}
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Soft skills</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {overview.resume.soft_skills.map((skill) => (
                <span key={skill} className="rounded-full border border-border bg-white/70 px-3 py-2 text-sm text-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="glass-panel-strong rounded-[32px] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Experience timeline</p>
            <div className="mt-5 space-y-4">
              {overview.resume.experience.map((item, index) => (
                <div key={item} className="flex gap-4 rounded-3xl border border-border bg-white/70 p-4 dark:bg-slate-950/60">
                  <div className="mt-1 h-10 w-10 rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500 text-center text-sm font-semibold leading-10 text-white">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="glass-panel-strong rounded-[32px] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Recommended jobs</p>
              <h2 className="mt-2 text-2xl font-semibold">Jobs your profile is already aligned with</h2>
            </div>
            <p className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                {overview.top_jobs.length} high-fit roles
            </p>
          </div>

          <div className="mt-6 grid gap-4 xl:grid-cols-3">
              {overview.top_jobs.map((job) => (
              <article key={job.title} className="rounded-3xl border border-border bg-white/75 p-5 dark:bg-slate-950/60">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{job.source}</p>
                    <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{job.company}</p>
                  </div>
                  <span className="rounded-full bg-slate-950 px-3 py-1 text-sm font-semibold text-white dark:bg-sky-500">{job.score}%</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
