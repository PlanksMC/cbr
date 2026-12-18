import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import {
  AUDIENCE_LABELS,
  formatUpdateDate,
  STATUS_LABELS,
  type RepublicUpdate,
} from "@/lib/republic-updates";
import { requireAdmin } from "@/utils/supabase/admin";
import { UpdateForm } from "./UpdateForm";
import { PublishDraftButton } from "./PublishDraftButton";
import { DeletePostingButton } from "./DeletePostingButton";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Manage Republic Postings",
};

export const instant = false;

export default async function AdminUpdatesPage() {
  const { supabase } = await requireAdmin();
  const { data: updates, error } = await supabase
    .from("republic_updates")
    .select(
      "id, title, summary, body, audience, status, published_at, created_at, updated_at, created_by, updated_by"
    )
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(`Unable to load Republic postings: ${error.message}`);
  }

  const records = updates as RepublicUpdate[];

  return (
    <>
      <PageHeader
        label="Administrator publishing"
        title="Manage Republic postings"
        description="Create official notices, save drafts, and publish updates for the public or confirmed-email members."
      />
      <div className={`container ${styles.page}`}>
        <section className={styles.panel}>
          <h2>Create a posting</h2>
          <p className={styles.description}>
            Published notices appear on the public Republic Postings page.
            Confirmed-account posts are visible only to signed-in members whose
            email address has been confirmed.
          </p>
          <UpdateForm />
        </section>

        <section className={styles.panel}>
          <h2>Recent postings</h2>
          {records.length ? (
            <div className={styles.recordList}>
              {records.map((record) => (
                <article className={styles.record} key={record.id}>
                  <div className={styles.recordMeta}>
                    <span>{STATUS_LABELS[record.status]}</span>
                    <span>{AUDIENCE_LABELS[record.audience]}</span>
                    <time dateTime={record.updated_at}>
                      Updated {formatUpdateDate(record.updated_at)}
                    </time>
                  </div>
                  <h3>{record.title}</h3>
                  {record.summary ? <p>{record.summary}</p> : null}
                  {record.status === "draft" ? (
                    <PublishDraftButton updateId={record.id} />
                  ) : null}
                  <DeletePostingButton
                    updateId={record.id}
                    title={record.title}
                  />
                </article>
              ))}
            </div>
          ) : (
            <p className={styles.description}>No postings have been created yet.</p>
          )}
        </section>
      </div>
    </>
  );
}
