import type { JobMatch } from "@/lib/api";
import { ApplicationActions } from "@/components/application-actions";

type JobCardProps = {
  job: JobMatch;
};

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="glass-panel-strong rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">{job.source}</p>
            <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{job.company} / {job.location}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {job.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-border bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-950/50 dark:text-slate-200">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-slate-950 px-5 py-4 text-white dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Match</p>
          <p className="mt-1 text-3xl font-semibold">{job.score}%</p>
          <p className="mt-1 text-sm text-slate-300">{job.salary}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Strengths</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {job.strengths.map((strength) => (
              <li key={strength} className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Missing skills</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {job.missing_skills.map((skill) => (
              <li key={skill} className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-500" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 rounded-2xl bg-sky-500/10 px-4 py-3 text-sm leading-6 text-sky-950 dark:text-sky-100">
        {job.recommendation}
      </p>

      <ApplicationActions job={job} />
    </article>
  );
}
