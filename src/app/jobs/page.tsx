import { AppShell } from "@/components/app-shell";
import { JobCard } from "@/components/job-card";
import { getJobRecommendations } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function JobsPage() {
  const jobs = await getJobRecommendations();

  return (
    <AppShell title="Job discovery" subtitle="Search and filter AI-ranked opportunities from multiple sources." active="/jobs">
      <div className="space-y-6">
        <section className="glass-panel-strong rounded-[32px] p-6">
          <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr_0.55fr]">
            <label className="rounded-2xl border border-border bg-white/80 px-4 py-3 dark:bg-slate-950/60">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Search</span>
              <input className="mt-1 w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Search by title, company, or skill" />
            </label>
            <label className="rounded-2xl border border-border bg-white/80 px-4 py-3 dark:bg-slate-950/60">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Location</span>
              <input className="mt-1 w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Casablanca, remote, Rabat" />
            </label>
            <label className="rounded-2xl border border-border bg-white/80 px-4 py-3 dark:bg-slate-950/60">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Match</span>
              <select className="mt-1 w-full bg-transparent text-sm outline-none">
                <option>Highest score</option>
                <option>Newest</option>
                <option>Location fit</option>
              </select>
            </label>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          {jobs.map((job) => (
            <JobCard key={job.title} job={job} />
          ))}
        </section>
      </div>
    </AppShell>
  );
}
