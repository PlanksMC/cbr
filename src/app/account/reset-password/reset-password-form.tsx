"use client";

import { useActionState } from "react";
import { updatePassword, type ResetPasswordState } from "./actions";
import styles from "@/app/auth/auth.module.css";

const initialState: ResetPasswordState = {};

export function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(updatePassword, initialState);

  return (
    <form action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}

      <div className={styles.field}>
        <label htmlFor="password" className={styles.label}>
          New password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="confirmPassword" className={styles.label}>
          Confirm new password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className={styles.input}
        />
      </div>

      <div className={styles.actions}>
        <button type="submit" className="button button-primary" disabled={pending}>
          {pending ? "Updating..." : "Update password"}
        </button>
      </div>
    </form>
  );
}
