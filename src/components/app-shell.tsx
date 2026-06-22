import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

type AppShellProps = {
  title: string;
  subtitle: string;
  active: string;
  children: React.ReactNode;
};

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/resume-analysis", label: "Resume analysis" },
  { href: "/jobs", label: "Jobs" },
  { href: "/tracker", label: "Tracker" },
];

export function AppShell({ title, subtitle, active, children }: AppShellProps) {
  return (
    <div className="min-h-screen px-4 py-6 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-border bg-white/60 shadow-[0_40px_120px_rgba(15,23,42,0.12)] backdrop-blur dark:bg-slate-950/50">
        <div className="grid lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="border-b border-border bg-white/65 p-6 dark:bg-slate-950/65 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between lg:block">
              <div>
                             <p className="px-4 text-base font-bold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">AutoPostule AI</p>

                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                  {title}
                </h1>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {subtitle}
                </p>
              </div>
              <div className="lg:hidden">
                <ThemeToggle />
              </div>
            </div>

            <nav className="mt-8 flex gap-3 overflow-auto pb-2 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0">
              {navItems.map((item) => {
                const isActive = active === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                        : "bg-white/60 text-slate-600 hover:bg-slate-900 hover:text-white dark:bg-slate-900/40 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 rounded-3xl border border-border bg-slate-950 p-5 text-white shadow-xl shadow-slate-950/20 dark:bg-slate-900">
              <p className="text-xs uppercase tracking-[0.3em] text-sky-300">AI engine</p>
              <p className="mt-3 text-lg font-semibold">Matching jobs in 12 seconds</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Gemini + embeddings + location logic generate shortlist recommendations for every profile.
              </p>
              <div className="mt-4 h-2 rounded-full bg-white/10">
                <div className="h-2 w-[78%] rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
              </div>
            </div>
          </aside>

          <main className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6 hidden items-center justify-end lg:flex">
              <ThemeToggle />
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
