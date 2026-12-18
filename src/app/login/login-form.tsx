"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { signIn, type AuthActionState } from "@/app/auth/actions";
import styles from "@/app/auth/auth.module.css";

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, initialState);
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/dashboard";
  const urlError = searchParams.get("error");

  return (
    <form action={formAction} className={styles.form}>
      <input type="hidden" name="next" value={next} />
      {urlError ? <p className={styles.error}>{urlError}</p> : null}
      {state.error ? <p className={styles.error}>{state.error}</p> : null}

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="password" className={styles.label}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={styles.input}
        />
      </div>

      <div className={styles.actions}>
        <button type="submit" className="button button-primary" disabled={pending}>
          {pending ? "Signing in..." : "Log in"}
        </button>
      </div>
    </form>
  );
}
