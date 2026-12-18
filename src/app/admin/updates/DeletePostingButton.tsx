"use client";

import { useActionState, useState } from "react";
import { deleteRepublicUpdate } from "./actions";
import styles from "./page.module.css";

export function DeletePostingButton({
  updateId,
  title,
}: {
  updateId: string;
  title: string;
}) {
  const [state, formAction, pending] = useActionState(deleteRepublicUpdate, {});
  const [confirming, setConfirming] = useState(false);

  return (
    <div className={styles.deleteControl}>
      {state.error ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}
      {confirming ? (
        <>
          <p className={styles.deletePrompt}>
            Delete “{title}”? This cannot be undone.
          </p>
          <form action={formAction} className={styles.deleteForm}>
            <input name="updateId" type="hidden" value={updateId} />
            <button
              className={`button button-secondary ${styles.deleteButton}`}
              type="submit"
              disabled={pending}
            >
              {pending ? "Deleting..." : "Confirm delete"}
            </button>
            <button
              className="button button-dark"
              type="button"
              disabled={pending}
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
          </form>
        </>
      ) : (
        <button
          className={`button button-secondary ${styles.deleteButton}`}
          type="button"
          aria-label={`Delete ${title}`}
          onClick={() => setConfirming(true)}
        >
          Delete
        </button>
      )}
    </div>
  );
}
