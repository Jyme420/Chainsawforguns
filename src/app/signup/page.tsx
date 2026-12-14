import Link from "next/link";
import { AuthForm } from "../auth/AuthForm";
import { signUp } from "../auth/actions";
import { safeNext } from "@/lib/auth";

export const metadata = { title: "Sign up · Trees Into Cashflow" };

export default async function Signup({ searchParams }: PageProps<"/signup">) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  return (
    <main className="page narrow">
      <h1>{next === "/apply" ? "Step 1: create your account" : "Create your student account"}</h1>
      <p className="muted">{next === "/apply" ? "Next you'll fill out a short application. Applying is free." : "You will use this to log in and watch your lessons."}</p>
      <div className="panel">
        <AuthForm action={signUp} submit="Create account">
          <input type="hidden" name="next" value={next} />
          <label htmlFor="full_name">Your name</label>
          <input id="full_name" name="full_name" type="text" autoComplete="name" required />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">Password (8 or more characters)</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
          <label className="check"><input type="checkbox" name="agree" required /> <span>I have read and agree to the <a href="/#disclaimer" target="_blank">safety disclaimer</a>. I understand tree climbing can cause serious injury or death and I climb at my own risk.</span></label>
        </AuthForm>
        <p className="muted">Already have an account? <Link href={`/login?next=${encodeURIComponent(next)}`}>Log in</Link></p>
      </div>
    </main>
  );
}
