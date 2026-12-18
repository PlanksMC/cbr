import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { OATH_VERSION } from "@/lib/membership-oath";
import styles from "../portal.module.css";

export const metadata: Metadata = {
  title: "Membership",
  description: "Register, sign in, and access Carboard Republic member services.",
};

export default function MembershipPage() {
  return (
    <>
      <PageHeader
        label="Membership services"
        title="Member registration portal"
        description="Membership requests and secure account access are handled through this website."
      />
      <div className={`container ${styles.page}`}>
        <p className={styles.intro}>
          Create an account to access member services. Email confirmation is
          required to receive confirmed-account Republic postings.
        </p>
        <nav className={styles.links} aria-label="Membership actions">
          <Link className={styles.linkCard} href="/register">
            Register <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.linkCard} href="/login">
            Log in <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.linkCard} href="/dashboard">
            Member dashboard <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.linkCard} href="/forgot-password">
            Password recovery <span aria-hidden="true">→</span>
          </Link>
        </nav>
        <div className={styles.steps}>
          <section className={styles.step}>
            <span className={styles.stepIndex}>01</span>
            <h2>Account details</h2>
            <p>Create a member account and confirm your email address.</p>
          </section>
          <section className={styles.step}>
            <span className={styles.stepIndex}>02</span>
            <h2>Oath review</h2>
            <p>Read the complete membership agreement before accepting it.</p>
          </section>
          <section className={styles.step}>
            <span className={styles.stepIndex}>03</span>
            <h2>Member access</h2>
            <p>Sign in to your protected dashboard and member services.</p>
          </section>
        </div>
        <section className={styles.section}>
          <h2>Required membership document</h2>
          <div className={styles.documentRow}>
            <strong>Official Membership Oath &amp; Agreement · Version {OATH_VERSION}</strong>
            <Link href="/membership/oath">Read agreement →</Link>
          </div>
        </section>
      </div>
    </>
  );
}
