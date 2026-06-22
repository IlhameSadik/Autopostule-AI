import Link from "next/link";
import { featureHighlights, pricingPlans, testimonials } from "@/lib/mock-data";
import { getDashboardOverview } from "@/lib/api";
import { SectionHeading } from "@/components/section-heading";
import { ThemeToggle } from "@/components/theme-toggle";

const sourceChips = ["Rekrute", "Emploi.ma", "Indeed", "Dreamjob", "LinkedIn soon"];

export const dynamic = "force-dynamic";

export default async function Home() {
  const overview = await getDashboardOverview();
  const topJobs = overview.top_jobs.slice(0, 3);

  return (
    <main className="relative overflow-hidden relative  dark:bg-slate-950">
      <div className="absolute inset-0 -z-10 grid-fade opacity-50 dark:opacity-25" />
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 rounded-full border border-border bg-white/60 px-4 py-3 backdrop-blur dark:bg-slate-950/60">
          <div>
             <p className="text-xl font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">AutoPostule AI</p>
          </div>
          <div className="flex  items-center dark:text-white gap-3">
            <ThemeToggle />
            <Link href="/login" className="hidden rounded-full border border-border px-4 py-2 text-sm font-medium  md:inline-flex">
              Login
            </Link>
            <p className=" text-white "><Link href="/dashboard" className="rounded-full bg-slate-950  px-4 py-2 text-sm font-medium text-white shadow-lg shadow-slate-950/20 dark:bg-sky-500">
              Open dashboard
            </Link></p>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-14 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white/75 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:bg-slate-950/65 dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Matching graduates to jobs with embeddings and AI scoring
            </div>

            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl dark:text-white font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Find the right job faster. Apply with AI, not guesswork.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                AutoPostule AI analyzes your resume, discovers relevant jobs from multiple sources, explains each match, and prepares tailored applications automatically.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/register" className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5">
                Start free
              </Link>
              <Link href="#features" className="rounded-full border border-border bg-white/70 px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-white dark:bg-slate-950/60 dark:hover:bg-slate-900">
                Explore features
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              {sourceChips.map((chip) => (
                <span key={chip} className="rounded-full border border-border bg-white/70 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="grid  gap-4">
            <div className="glass-panel-strong rounded-[32px] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-sky-600 dark:text-sky-400">AI match score</p>
                  <p className="text-4xl font-semibold text-foreground">94%</p>
                </div>
                <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-sky-500">
                  <p className="text-xs uppercase tracking-[0.28em] text-sky-200">Resume</p>
                  <p className="mt-1 text-sm font-semibold">2 mins ago</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div>
                  <div className="mb-2 flex justify-between text-sm text-slate-600 dark:text-slate-300">
                    <span>Technical skills</span>
                    <span>High fit</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-200/80 dark:bg-slate-800">
                    <div className="h-3 w-[92%] rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm text-slate-600 dark:text-slate-300">
                    <span>Location compatibility</span>
                    <span>Strong</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-200/80 dark:bg-slate-800">
                    <div className="h-3 w-[84%] rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-panel rounded-[28px] p-5">
                <p className="text-sm text-slate-500 dark:text-slate-400">Applications today</p>
                <p className="mt-2 text-3xl font-semibold">{overview.summary.applications}</p>
                <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">{overview.summary.interviews} interviews in progress</p>
              </div>
              <div className="glass-panel rounded-[28px] p-5">
                <p className="text-sm text-slate-500 dark:text-slate-400">Interviews this month</p>
                <p className="mt-2 text-3xl font-semibold">{overview.summary.interviews}</p>
                <p className="mt-2 text-sm text-sky-600 dark:text-sky-400">{overview.stats[1]?.change ?? "Live from API"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core workflow"
          title="A job search stack built around the candidate, not the portal."
          description="From PDF resume upload to AI scoring and auto applications, each step is designed to reduce manual effort and improve fit quality."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featureHighlights.map((feature) => (
            <article key={feature.title} className="glass-panel-strong rounded-[28px] p-6 transition hover:-translate-y-1">
              <div className="mb-5 h-11 w-11 rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500" />
              <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-panel-strong rounded-[32px] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Top recommendations</p>
            <div className="mt-5 space-y-4">
              {topJobs.map((job) => (
                <div key={job.title} className="rounded-3xl border border-border bg-white/75 p-4 dark:bg-slate-950/60">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-foreground">{job.title}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{job.company} · {job.source}</p>
                    </div>
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-sm font-semibold text-white dark:bg-sky-500">
                      {job.score}%
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-700 dark:text-sky-300">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="glass-panel-strong rounded-[32px] p-6">
              <SectionHeading
                eyebrow="Why it works"
                title="Match explanations you can trust"
                description="Every recommendation includes strengths, missing skills, and a short AI-generated rationale so candidates know exactly why a job was surfaced."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {testimonials.map((item) => (
                <blockquote key={item.name} className="glass-panel rounded-[28px] p-6">
                  <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">“{item.text}”</p>
                  <footer className="mt-5">
                    <p className="font-semibold text-foreground">{item.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple plans for individual seekers and placement teams."
          description="Start free, upgrade when you need more automation, or use the team plan for shared candidate pipelines and reporting."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article key={plan.name} className={`rounded-[30px] p-6 ${plan.featured ? "bg-slate-950 text-white shadow-2xl shadow-slate-950/20 dark:bg-sky-500" : "glass-panel-strong"}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-300">{plan.name}</p>
              <p className="mt-3 text-4xl font-semibold">{plan.price}</p>
              <p className={`mt-2 text-sm leading-7 ${plan.featured ? "text-slate-300" : "text-slate-600 dark:text-slate-300"}`}>{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex gap-3">
                    <span className={`mt-1 h-2 w-2 rounded-full ${plan.featured ? "bg-white" : "bg-sky-500"}`} />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="glass-panel-strong rounded-[36px] px-6 py-10 text-center md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Ready to launch</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Turn one resume into a targeted, AI-assisted job search pipeline.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Upload a CV, review the analysis, rank opportunities, and let the platform draft applications that sound like you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20">
              Create account
            </Link>
            <Link href="/dashboard" className="rounded-full border border-border bg-white/80  px-6 py-3 text-sm font-semibold text-foreground dark:bg-slate-950/60">
              View dashboard
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
