"use client";

import { useEffect, useState } from "react";
import { ResumeUpload } from "@/components/resume-upload";
import type { ResumeWebhookResponse } from "@/lib/types";

type ResumeAnalysisPanelProps = {
  initialResume: ResumeWebhookResponse | null;
};

export function ResumeAnalysisPanel({
  initialResume,
}: ResumeAnalysisPanelProps) {
  const [resume, setResume] =
    useState<ResumeWebhookResponse | null>(initialResume);

  // Charger les données sauvegardées au démarrage
  useEffect(() => {
    const saved = localStorage.getItem("resumeData");

    if (saved) {
      setResume(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
      {/* Upload */}
      <section className="glass-panel-strong rounded-[32px] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">
          Upload CV
        </p>

        <ResumeUpload onAnalyzed={setResume} />
      </section>

      {/* Résultat */}
      <section className="space-y-6">
        {!resume ? (
          <div className="glass-panel-strong rounded-[32px] p-8 text-center text-slate-500">
            Upload your CV to display the analysis.
          </div>
        ) : (
          <>
            {/* Technical Skills */}
            <article className="glass-panel-strong rounded-[32px] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">
                Technical Skills
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {resume.resumeInsights.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-sky-500/10 px-3 py-2 text-sm font-medium text-sky-700 dark:text-sky-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Soft Skills
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {resume.resumeInsights.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-white/75 px-3 py-2 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>

            {/* AI Insights */}
            <article className="glass-panel-strong rounded-[32px] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
                AI Insights
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
  <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Technical Skills
    </p>
    <p className="mt-2 text-2xl font-semibold">
      {resume.resumeInsights.skills.length}
    </p>
  </div>

  <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Soft Skills
    </p>
    <p className="mt-2 text-2xl font-semibold">
      {resume.resumeInsights.softSkills.length}
    </p>
  </div>

  <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Matching Jobs
    </p>
    <p className="mt-2 text-2xl font-semibold">
      {resume.matchCandidates.length}
    </p>
  </div>

  <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Seniority
    </p>
    <p className="mt-2 text-lg font-semibold">
      {resume.resumeInsights.seniority}
    </p>
  </div>
</div>
            </article>

            {/* Profile */}
            <article className="glass-panel-strong rounded-[32px] p-6">
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
  <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Languages
    </p>
    <p className="mt-2 font-semibold text-slate-900 dark:text-white">
      {resume.resumeInsights.languages.join(" / ")}
    </p>
  </div>

  <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Location
    </p>
    <p className="mt-2 font-semibold text-slate-900 dark:text-white">
      {resume.resumeInsights.location}
    </p>
  </div>

  <div className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Education
    </p>
    <p className="mt-2 font-semibold text-slate-900 dark:text-white">
      {resume.resumeInsights.education}
    </p>
  </div>

 
</div>
            </article>

            {/* Experience */}
            <article className="glass-panel-strong rounded-[32px] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
                Experience
              </p>

              <div className="mt-4 space-y-3">
                {resume.resumeInsights.experience.map((exp, index) => (
                  <p key={index}>{exp}</p>
                ))}
              </div>
            </article>
          </>
        )}
      </section>
    </div>
  );
}