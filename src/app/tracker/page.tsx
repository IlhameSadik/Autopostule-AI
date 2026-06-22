import { AppShell } from "@/components/app-shell";
import { KanbanBoard } from "@/components/kanban-board";
import { getDashboardOverview } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function TrackerPage() {
  const overview = await getDashboardOverview();
  const applications = overview.summary.applications;
  const interviews = overview.summary.interviews;
  const successRate = Math.round(overview.summary.success_rate * 100);

  return (
    <AppShell title="Application tracker" subtitle="Monitor application status from applied to accepted." active="/tracker">
      <div className="space-y-6">
        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Applied", applications],
            ["Under review", applications - interviews],
            ["Interviews scheduled", interviews],
          ].map(([label, value]) => (
            <article key={label as string} className="glass-panel-strong rounded-[28px] p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">{label as string}</p>
              <p className="mt-3 text-4xl font-semibold">{value as number}</p>
            </article>
          ))}
        </section>

        <section className="glass-panel-strong rounded-[28px] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Tracker summary</p>
              <h2 className="mt-2 text-2xl font-semibold">{successRate}% success rate with live application data</h2>
            </div>
          </div>
        </section>

        <KanbanBoard pipeline={overview.pipeline} />
      </div>
    </AppShell>
  );
}
