import { AuthForm } from "../auth/AuthForm";
import { sendReset } from "../auth/actions";

export default function Forgot() {
  return (
    <main className="page narrow">
      <h1>Reset your password</h1>
      <div className="panel">
        <AuthForm action={sendReset} submit="Send reset link">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </AuthForm>
      </div>
    </main>
  );
}
