import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import styles from "../portal.module.css";

export const metadata: Metadata = {
  title: "Government and Institutions",
  description: "Government structure and public institutional information.",
};

export default function GovernmentPage() {
  return (
    <>
      <PageHeader
        label="Government and institutions"
        title="Institutional record"
        description="A central directory for public offices, established institutions, and official government information."
      />
      <div className={`container ${styles.page}`}>
        <p className={styles.intro}>
          Government information is organized here so visitors can find public
          offices and institutional records without searching through unrelated
          sections.
        </p>
        <section className={styles.section}>
          <h2>Public office directory</h2>
          <p>
            No institutional listings have been published yet. Approved offices
            and public contacts will appear here when available.
          </p>
        </section>
        <nav className={styles.links} aria-label="Related government pages">
          <Link className={styles.linkCard} href="/national-defense">
            National Defense <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.linkCard} href="/updates">
            Republic postings and updates <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
