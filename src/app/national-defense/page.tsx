import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import styles from "../portal.module.css";

export const metadata: Metadata = {
  title: "National Defense",
  description: "Authorized public information from National Defense.",
};

export default function NationalDefensePage() {
  return (
    <>
      <PageHeader
        label="National defense"
        title="Public information and readiness"
        description="Public defense information is maintained in a clear, authorized, and orderly format."
      />
      <div className={`container ${styles.page}`}>
        <p className={styles.intro}>
          This dedicated page is for information approved for public release by
          the Republic.
        </p>
        <section className={styles.section}>
          <h2>Public release register</h2>
          <p>
            No operational security information, defense plans, or sensitive
            material is published on this website.
          </p>
          <p>
            Authorized public material will be added when it is approved for
            release. No unverified information is presented here.
          </p>
        </section>
        <nav className={styles.links} aria-label="Related pages">
          <Link className={styles.linkCard} href="/government">
            Government and institutions <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.linkCard} href="/updates">
            Republic postings and updates <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
