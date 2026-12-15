"use client";
import { useActionState } from "react";
import { signIn, type AdminState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<AdminState, FormData>(signIn, {});
  return (
    <form action={action} className="space-y-4">
      <label className="block"><span className="text-[14px] font-semibold">Email</span><input name="email" type="email" required autoComplete="username" className="field mt-1.5" /></label>
      <label className="block"><span className="text-[14px] font-semibold">Password</span><input name="password" type="password" required autoComplete="current-password" className="field mt-1.5" /></label>
      {state.error && <p role="alert" className="text-[14px] font-medium text-accent-dark">{state.error}</p>}
      <button disabled={pending} className="btn btn-primary w-full disabled:opacity-60">{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
