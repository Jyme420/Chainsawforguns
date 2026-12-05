import { AuthForm } from "../auth/AuthForm";
import { updatePassword } from "../auth/actions";
import { requireUser } from "@/lib/auth";

export default async function Reset() {
  await requireUser("/reset-password");
  return (
    <main className="page narrow">
      <h1>Choose a new password</h1>
      <div className="panel">
        <AuthForm action={updatePassword} submit="Save password">
          <label htmlFor="password">New password (8 or more characters)</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
        </AuthForm>
      </div>
    </main>
  );
}
