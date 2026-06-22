"use client";

import { useMemo, useState } from "react";
import type { JobMatch } from "@/lib/api";

type ApplicationActionsProps = {
  job: JobMatch;
};

type Mode = "manual" | "auto";

export function ApplicationActions({ job }: ApplicationActionsProps) {
  const [mode, setMode] = useState<Mode>("auto");
  const [submitted, setSubmitted] = useState(false);

  const draft = useMemo(() => {
    return {
      subject: `Application - ${job.title}`,
      email: `Hello ${job.company} team,\n\nI am interested in the ${job.title} role. My profile aligns strongly with ${job.strengths.slice(0, 2).join(" and ").toLowerCase()}, and I would be glad to discuss how I can contribute.\n\nBest regards,`,
      coverLetter: `I am applying for ${job.title} because the role matches my current stack and growth direction. ${job.recommendation} I can contribute quickly on ${job.tags.slice(0, 2).join(" and ")} while continuing to improve on ${job.missing_skills.join(", ")}.`,
    };
  }, [job]);

  return (
    <div className="mt-5 rounded-2xl border border-border bg-white/70 p-4 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl border border-border bg-white/80 p-1 dark:bg-slate-900/70">
          {(["auto", "manual"] as Mode[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                mode === item
                  ? "bg-slate-950 text-white dark:bg-sky-500"
                  : "text-slate-600 hover:text-foreground dark:text-slate-300"
              }`}
            >
              {item === "auto" ? "Auto apply" : "Manual"}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="rounded-2xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-sky-500/20"
        >
          {mode === "auto" ? "Generate and apply" : "Prepare application"}
        </button>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900/70">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Custom email</p>
          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700 dark:text-slate-300">{draft.email}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900/70">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Cover letter</p>
          <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{draft.coverLetter}</p>
        </div>
      </div>

      {submitted && (
        <p className="mt-3 rounded-2xl bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          Application draft ready for tracking with subject: {draft.subject}
        </p>
      )}
    </div>
  );
}
