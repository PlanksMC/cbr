"use client";

import { useActionState } from "react";
import { createRepublicUpdate } from "./actions";
import styles from "./page.module.css";

export function UpdateForm() {
  const [state, formAction, pending] = useActionState(createRepublicUpdate, {});

  return (
    <form action={formAction} className={styles.form}>
      <label className={styles.field}>
        <span>Title</span>
        <input name="title" type="text" maxLength={160} required />
      </label>

      <label className={styles.field}>
        <span>Short summary <small>(optional, 300 characters max)</small></span>
        <input name="summary" type="text" maxLength={300} />
      </label>

      <label className={styles.field}>
        <span>Posting body</span>
        <textarea name="body" rows={8} maxLength={8000} required />
      </label>

      <label className={styles.field}>
        <span>Who can read this?</span>
        <select name="audience" defaultValue="public">
          <option value="public">Everyone (public)</option>
          <option value="confirmed">Confirmed email accounts</option>
        </select>
      </label>

      {state.error ? (
        <p className={styles.error} role="alert">{state.error}</p>
      ) : null}
      {state.message ? (
        <p className={styles.success} role="status">{state.message}</p>
      ) : null}

      <div className={styles.actions}>
        <button
          className="button button-secondary"
          type="submit"
          name="status"
          value="draft"
          disabled={pending}
        >
          {pending ? "Saving..." : "Save draft"}
        </button>
        <button
          className="button button-primary"
          type="submit"
          name="status"
          value="published"
          disabled={pending}
        >
          {pending ? "Publishing..." : "Publish posting"}
        </button>
      </div>
    </form>
  );
}
