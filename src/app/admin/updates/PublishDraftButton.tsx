"use client";

import { useActionState } from "react";
import { publishRepublicUpdate } from "./actions";
import styles from "./page.module.css";

export function PublishDraftButton({ updateId }: { updateId: string }) {
  const [state, formAction, pending] = useActionState(publishRepublicUpdate, {});

  return (
    <form action={formAction} className={styles.publishForm}>
      <input name="updateId" type="hidden" value={updateId} />
      {state.error ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}
      <button
        className="button button-primary"
        type="submit"
        disabled={pending}
      >
        {pending ? "Publishing..." : "Publish draft"}
      </button>
    </form>
  );
}
