"use client";
import { useActionState } from "react";
import type { FormState } from "./actions";

export function AuthForm({
  action, submit, children,
}: {
  action: (s: FormState, fd: FormData) => Promise<FormState>;
  submit: string;
  children: React.ReactNode;
}) {
  const [state, run, pending] = useActionState(action, undefined);
  if (state?.message) return <p className="ok">{state.message}</p>;
  return (
    <form action={run}>
      {children}
      {state?.error && <p className="err" role="alert">{state.error}</p>}
      <p style={{ marginTop: 20 }}>
        <button className="btn" disabled={pending}>{pending ? "One moment…" : submit}</button>
      </p>
    </form>
  );
}
