import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-5xl gap-0 overflow-hidden rounded-[36px] border border-border bg-white/70 shadow-[0_30px_100px_rgba(15,23,42,0.12)] backdrop-blur lg:grid-cols-2 dark:bg-slate-950/60">
        <section className="bg-gradient-to-br from-sky-500 to-emerald-500 p-8 text-white lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Get started</p>
          <h1 className="mt-4 max-w-md text-4xl font-semibold tracking-tight">Create your candidate profile and start matching instantly.</h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
            Upload a CV, analyze your profile, and let AutoPostule AI surface relevant jobs with explanations.
          </p>
        </section>

        <section className="p-8 lg:p-10">
          <div className="max-w-md space-y-6">
            <div>
              <h2 className="text-3xl font-semibold text-foreground">Register</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Create your account to unlock AI matching.</p>
            </div>

            <form className="space-y-4">
              <input className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none placeholder:text-slate-400 dark:bg-slate-950/60" placeholder="Full name" />
              <input className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none placeholder:text-slate-400 dark:bg-slate-950/60" placeholder="Email address" />
              <input className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none placeholder:text-slate-400 dark:bg-slate-950/60" placeholder="Password" type="password" />
              <button className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white dark:bg-sky-500">Create account</button>
            </form>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Already have an account? <Link href="/login" className="font-medium text-sky-600 dark:text-sky-400">Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
