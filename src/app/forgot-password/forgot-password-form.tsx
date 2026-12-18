"use client";

import { useActionState } from "react";
import { requestPasswordReset, type AuthActionState } from "@/app/auth/actions";
import styles from "@/app/auth/auth.module.css";

const initialState: AuthActionState = {};

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState);

  return (
    <form action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}
      {state.message ? <p className={styles.message}>{state.message}</p> : null}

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

      <div className={styles.actions}>
        <button type="submit" className="button button-primary" disabled={pending}>
          {pending ? "Sending..." : "Send reset link"}
        </button>
      </div>
    </form>
  );
}
