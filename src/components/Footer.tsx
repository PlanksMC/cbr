import Link from "next/link";
import { Flag } from "./Flag";
import { TopographicLines } from "./TopographicLines";
import styles from "./Footer.module.css";

const year = 2026;

export function Footer() {
  return (
    <footer className={styles.footer}>
      <TopographicLines variant="blue" strength="subtle" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandBlock}>
          <div className={styles.brandRow}>
            <Flag width={64} height={42} />
            <div>
              <p className={styles.name}>Carboard Republic</p>
              <p className={styles.motto}>Loyalty, Unity, and Freedom</p>
            </div>
          </div>
          <p className={styles.description}>
            Official government portal for public information, membership, and
            member services.
          </p>
          <p className={styles.official}>Official government website</p>
        </div>

        <div className={styles.linksBlock}>
          <p className={styles.heading}>Republic</p>
          <ul className={styles.links}>
            <li>
              <Link href="/">Portal home</Link>
            </li>
            <li>
              <Link href="/government">Government</Link>
            </li>
            <li>
              <Link href="/national-defense">National defense</Link>
            </li>
            <li>
              <Link href="/updates">Republic postings</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linksBlock}>
          <p className={styles.heading}>Membership</p>
          <ul className={styles.links}>
            <li>
              <Link href="/register">Register</Link>
            </li>
            <li>
              <Link href="/login">Member login</Link>
            </li>
            <li>
              <Link href="/dashboard">Member dashboard</Link>
            </li>
            <li>
              <Link href="/forgot-password">Password recovery</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linksBlock}>
          <p className={styles.heading}>Documents</p>
          <ul className={styles.links}>
            <li>
              <Link href="/documents">Official documents</Link>
            </li>
            <li>
              <Link href="/membership/oath">Membership oath</Link>
            </li>
            <li>
              <Link href="/government">Public information</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>© {year} Carboard Republic. All rights reserved.</p>
          <p className={styles.note}>
            Official information is published by authorized representatives.
          </p>
        </div>
      </div>
    </footer>
  );
}
