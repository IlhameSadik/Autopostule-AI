import type { ApplicationItem } from "@/lib/mock-data";

const statusStyles: Record<string, string> = {
  Applied: "from-sky-500/15 to-sky-500/5 text-sky-700 dark:text-sky-200",
  "Under Review": "from-amber-500/15 to-amber-500/5 text-amber-700 dark:text-amber-200",
  Interview: "from-violet-500/15 to-violet-500/5 text-violet-700 dark:text-violet-200",
  Rejected: "from-rose-500/15 to-rose-500/5 text-rose-700 dark:text-rose-200",
  Accepted: "from-emerald-500/15 to-emerald-500/5 text-emerald-700 dark:text-emerald-200",
};

type KanbanBoardProps = {
  pipeline: Record<string, ApplicationItem[]>;
};

export function KanbanBoard({ pipeline }: KanbanBoardProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-5">
      {Object.entries(pipeline).map(([status, items]) => (
        <section key={status} className="glass-panel-strong rounded-3xl p-4">
          <div className={`rounded-2xl bg-gradient-to-br px-4 py-3 ${statusStyles[status]}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{status}</h3>
              <span className="rounded-full bg-white/70 px-2 py-1 text-xs font-semibold text-slate-900">
                {items.length}
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <article key={`${item.title}-${item.company}`} className="rounded-2xl border border-border bg-white/80 p-4 text-sm shadow-sm dark:bg-slate-950/60">
                <p className="font-semibold text-foreground">{item.title}</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{item.company}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{item.date}</span>
                  <span>{item.score}% match</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
