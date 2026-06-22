"use client";

import { useState } from "react";
import { ResumeUpload } from "@/components/resume-upload";
import type { ResumeAnalysis } from "@/lib/api";

type ResumeAnalysisPanelProps = {
  initialResume: ResumeAnalysis;
};

export function ResumeAnalysisPanel({ initialResume }: ResumeAnalysisPanelProps) {
  const [resume, setResume] = useState(initialResume);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
      <section className="glass-panel-strong rounded-[32px] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Upload CV</p>
        <ResumeUpload onAnalyzed={setResume} />

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
            <p className="text-sm text-slate-500 dark:text-slate-400">Technical skills</p>
            <p className="mt-2 text-2xl font-semibold">{resume.technical_skills.length}</p>
          </div>
          <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
            <p className="text-sm text-slate-500 dark:text-slate-400">Soft skills</p>
            <p className="mt-2 text-2xl font-semibold">{resume.soft_skills.length}</p>
          </div>
          <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
            <p className="text-sm text-slate-500 dark:text-slate-400">Languages</p>
            <p className="mt-2 text-2xl font-semibold">{resume.languages.length}</p>
          </div>
          <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
            <p className="text-sm text-slate-500 dark:text-slate-400">Seniority</p>
            <p className="mt-2 text-lg font-semibold">{resume.seniority}</p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <article className="glass-panel-strong rounded-[32px] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Extracted skills</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {resume.technical_skills.map((skill) => (
              <span key={skill} className="rounded-full bg-sky-500/10 px-3 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
                {skill}
              </span>
            ))}
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Soft skills</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {resume.soft_skills.map((skill) => (
              <span key={skill} className="rounded-full border border-border bg-white/75 px-3 py-2 text-sm font-medium text-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                {skill}
              </span>
            ))}
          </div>
        </article>

        <article className="glass-panel-strong rounded-[32px] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">AI insights</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
            {resume.insights.map((insight) => (
              <li key={insight} className="rounded-2xl bg-white/75 p-4 dark:bg-slate-950/60">
                {insight}
              </li>
            ))}
          </ul>
        </article>

        <article className="glass-panel-strong rounded-[32px] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Profile details</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
              <p className="text-sm text-slate-500 dark:text-slate-400">Languages</p>
              <p className="mt-2 font-semibold">{resume.languages.join(" / ")}</p>
            </div>
            <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
              <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
              <p className="mt-2 font-semibold">{resume.location}</p>
            </div>
            <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
              <p className="text-sm text-slate-500 dark:text-slate-400">Education</p>
              <p className="mt-2 font-semibold">{resume.education}</p>
            </div>
            <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
              <p className="text-sm text-slate-500 dark:text-slate-400">Seniority</p>
              <p className="mt-2 font-semibold">{resume.seniority}</p>
            </div>
          </div>
        </article>

        <article className="glass-panel-strong rounded-[32px] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Experience</p>
          <div className="mt-4 space-y-3">
            {resume.experience.map((item) => (
              <p key={item} className="rounded-2xl bg-white/75 p-4 text-sm leading-7 text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
                {item}
              </p>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
