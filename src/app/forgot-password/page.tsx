import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-[36px] border border-border bg-white/70 p-8 shadow-[0_30px_100px_rgba(15,23,42,0.12)] backdrop-blur dark:bg-slate-950/60 lg:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">Account recovery</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">Reset your password</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          Enter your email and we will send a secure reset link.
        </p>

        <form className="mt-8 space-y-4">
          <input className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none placeholder:text-slate-400 dark:bg-slate-950/60" placeholder="Email address" />
          <button className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white dark:bg-sky-500">Send reset link</button>
        </form>

        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          Remembered it? <Link href="/login" className="font-medium text-sky-600 dark:text-sky-400">Back to login</Link>
        </p>
      </div>
    </main>
  );
}
