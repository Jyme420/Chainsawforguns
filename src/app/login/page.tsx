import Link from "next/link";
import { AuthForm } from "../auth/AuthForm";
import { signIn } from "../auth/actions";
import { safeNext } from "@/lib/auth";

export const metadata = { title: "Log in · Trees Into Cashflow" };

export default async function Login({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  return (
    <main className="page narrow">
      <h1>Log in</h1>
      {sp.error === "profile" && (
        <p className="err" role="alert">You&apos;re logged in, but your account details couldn&apos;t be loaded. The database setup in SETUP.md may not be finished. Email jyme@thearboristgroup.com if this keeps happening.</p>
      )}
      <div className="panel">
        <AuthForm action={signIn} submit="Log in">
          <input type="hidden" name="next" value={next} />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
        </AuthForm>
        <p className="muted"><Link href="/forgot-password">Forgot your password?</Link></p>
        <p className="muted">New here? <Link href={`/signup?next=${encodeURIComponent(next)}`}>Create an account</Link></p>
      </div>
    </main>
  );
}
