import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { OATH_VERSION } from "@/lib/membership-oath";
import styles from "../portal.module.css";

export const metadata: Metadata = {
  title: "Official Documents",
  description: "Browse the Carboard Republic public document register.",
};

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        label="Constitution and official documents"
        title="Public document register"
        description="Official documents are listed here as they are approved for public access."
      />
      <div className={`container ${styles.page}`}>
        <section className={styles.section}>
          <div className={styles.documentRow}>
            <strong>Official Membership Oath &amp; Agreement · Version {OATH_VERSION}</strong>
            <Link href="/membership/oath">Read document →</Link>
          </div>
          <div className={styles.documentRow}>
            <strong>Constitution, laws, and public regulations</strong>
            <span>Awaiting publication</span>
          </div>
        </section>
        <p className={styles.intro}>
          The register will be updated as additional official documents are
          approved.
        </p>
      </div>
    </>
  );
}
