"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import type { ResumeWebhookResponse } from "@/lib/types";

export default function DashboardClient() {
  const [resume, setResume] =
    useState<ResumeWebhookResponse | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("resumeData");

    if (saved) {
      setResume(JSON.parse(saved));
    }
  }, []);

  return (
    <AppShell
      title="Candidate Dashboard"
      subtitle="Your latest AI analysis and matching opportunities"
      active="/dashboard"
    >
      {!resume ? (
        <div className="rounded-3xl border p-8 text-center text-slate-500">
          No CV analyzed yet.
        </div>
      ) : (
        <div className="space-y-10">
          {/* Dashboard */}
          <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <div className="glass-panel-strong rounded-[28px] p-6">
              <p className="text-sm uppercase tracking-widest text-slate-500">
                Jobs Found
              </p>
              <h2 className="mt-3 text-5xl font-bold">
                {resume.matchCandidates.length}
              </h2>
            </div>

            <div className="glass-panel-strong rounded-[28px] p-6">
              <p className="text-sm uppercase tracking-widest text-slate-500">
                Technical Skills
              </p>
              <h2 className="mt-3 text-5xl font-bold">
                {resume.resumeInsights.skills.length}
              </h2>
            </div>

            <div className="glass-panel-strong rounded-[28px] p-6">
              <p className="text-sm uppercase tracking-widest text-slate-500">
                Soft Skills
              </p>
              <h2 className="mt-3 text-5xl font-bold">
                {resume.resumeInsights.softSkills.length}
              </h2>
            </div>

            <div className="glass-panel-strong rounded-[28px] p-6">
              <p className="text-sm uppercase tracking-widest text-slate-500">
                Languages
              </p>
              <h2 className="mt-3 text-5xl font-bold">
                {resume.resumeInsights.languages.length}
              </h2>
            </div>
          </section>

          {/* Jobs */}
          <section>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Recommended Jobs
                </h2>
                <p className="text-sm text-slate-500">
                  Jobs matched with your resume
                </p>
              </div>

              <span className="rounded-full bg-sky-500/10 px-4 py-2 text-sm font-semibold text-sky-600">
                {resume.matchCandidates.length} Jobs
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {resume.matchCandidates.map((job) => (
                <article
                  key={job.job_id}
                  className="rounded-3xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-slate-950"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      {job.employer_logo && (
                        <img
                          src={job.employer_logo}
                          alt={job.employer_name}
                          className="mb-4 h-12 w-12 rounded-xl object-contain"
                        />
                      )}

                      <h3 className="text-lg font-bold text-foreground">
                        {job.job_title}
                      </h3>

                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        {job.employer_name}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs dark:bg-slate-800">
                          {job.job_location}
                        </span>

                        
                      </div>
                    </div>

                    <a
                      href={job.job_apply_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-sky-600 px-4 py-3 font-semibold text-white transition hover:bg-sky-700"
                    >
                      Apply Now
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </AppShell>
  );
}