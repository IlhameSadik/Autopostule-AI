"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import type { ResumeWebhookResponse } from "@/lib/types";

export default function JobsPage() {
  const [resume, setResume] =
    useState<ResumeWebhookResponse | null>(null);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("All");

  useEffect(() => {
    const saved = localStorage.getItem("resumeData");

    if (saved) {
      setResume(JSON.parse(saved));
    }
  }, []);

  const filteredJobs = useMemo(() => {
    if (!resume) return [];

    return resume.matchCandidates.filter((job) => {
      const matchesSearch =
        job.job_title.toLowerCase().includes(search.toLowerCase()) ||
        job.employer_name.toLowerCase().includes(search.toLowerCase());

      const matchesLocation =
        location === "" ||
        job.job_location.toLowerCase().includes(location.toLowerCase());

      const matchesType =
        type === "All" ||
        job.job_employment_type.toLowerCase() === type.toLowerCase();

      return matchesSearch && matchesLocation && matchesType;
    });
  }, [resume, search, location, type]);

  return (
    <AppShell
      title="Job Discovery"
      subtitle="Jobs matched with your resume"
      active="/jobs"
    >
      {!resume ? (
        <div className="rounded-3xl border p-8 text-center text-slate-500">
          Upload your CV first.
        </div>
      ) : (
        <div className="space-y-8">
          {/* Search */}
          <section className="glass-panel-strong rounded-[32px] p-6">
            <div className="grid gap-4 lg:grid-cols-3">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title or company..."
                className="rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none dark:bg-slate-950/60"
              />

              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location..."
                className="rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none dark:bg-slate-950/60"
              />

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none dark:bg-slate-950/60"
              >
                <option value="All">All Jobs</option>
                <option value="Full-time">Full-time</option>
                <option value="Contractor">Contractor</option>
              </select>
            </div>
          </section>

          {/* Jobs */}
          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredJobs.length === 0 ? (
              <div className="col-span-full rounded-3xl border p-8 text-center text-slate-500">
                No jobs found.
              </div>
            ) : (
              filteredJobs.map((job) => (
                <article
                  key={job.job_id}
                  className="rounded-3xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-950"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      {job.employer_logo && (
                        <img
                          src={job.employer_logo}
                          alt={job.employer_name}
                          className="mb-4 h-14 w-14 rounded-xl object-contain"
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

                      {job.job_salary_string && (
                        <p className="mt-4 font-semibold text-emerald-600">
                          {job.job_salary_string}
                        </p>
                      )}
                    </div>

                    <a
                      href={job.job_apply_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 rounded-xl bg-sky-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-sky-700"
                    >
                      Apply Now
                    </a>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      )}
    </AppShell>
  );
}