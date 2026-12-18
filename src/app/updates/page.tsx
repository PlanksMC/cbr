import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import {
  AUDIENCE_LABELS,
  formatUpdateDate,
  type RepublicUpdate,
} from "@/lib/republic-updates";
import { createClient } from "@/utils/supabase/server";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Republic Postings",
  description: "Official public notices and Republic updates.",
};

export const instant = false;

export default async function UpdatesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: updates, error } = await supabase
    .from("republic_updates")
    .select(
      "id, title, summary, body, audience, status, published_at, created_at, updated_at, created_by, updated_by"
    )
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    throw new Error(`Unable to load Republic postings: ${error.message}`);
  }

  const publishedUpdates = updates as RepublicUpdate[];
  const emailConfirmed = Boolean(user?.email_confirmed_at);

  return (
    <>
      <PageHeader
        label="Official announcements"
        title="Republic postings"
        description="Official notices and updates published by authorized Republic administrators."
      />
      <div className={`container ${styles.page}`}>
        <p className={styles.accessNote}>
          Public postings are visible to everyone. Posts marked for confirmed
          accounts are available after you sign in with a confirmed email
          address.
          {user ? (
            <strong>
              {" "}
              Your email is {emailConfirmed ? "confirmed" : "not yet confirmed"}.
            </strong>
          ) : null}
        </p>

        {publishedUpdates.length ? (
          <div className={styles.list}>
            {publishedUpdates.map((update) => (
              <article className={styles.post} key={update.id}>
                <div className={styles.postMeta}>
                  <span>{AUDIENCE_LABELS[update.audience]}</span>
                  <time dateTime={update.published_at ?? update.created_at}>
                    {formatUpdateDate(update.published_at)}
                  </time>
                </div>
                <h2>{update.title}</h2>
                {update.summary ? (
                  <p className={styles.summary}>{update.summary}</p>
                ) : null}
                <p className={styles.body}>{update.body}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2>No postings yet</h2>
            <p>Approved Republic postings will appear here when published.</p>
          </div>
        )}
      </div>
    </>
  );
}
