"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, useState } from "react";
import { signOut } from "@/app/auth/actions";
import {
  getAuthSnapshot,
  getServerAuthSnapshot,
  subscribeAuthState,
} from "@/utils/supabase/auth-store";
import { Flag } from "./Flag";
import styles from "./Header.module.css";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/government", label: "Government" },
  { href: "/national-defense", label: "National defense" },
  { href: "/updates", label: "Republic postings" },
  { href: "/membership", label: "Membership" },
];

export function Header() {
  const pathname = usePathname();
  const auth = useSyncExternalStore(
    subscribeAuthState,
    getAuthSnapshot,
    getServerAuthSnapshot
  );
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className={styles.header}>
      <div className={styles.utility}>
        <div className={`container ${styles.utilityInner}`}>
          <p className={styles.identifier}>Official government website</p>
          <p className={styles.motto}>Loyalty, Unity, and Freedom</p>
        </div>
      </div>

      <div className={`container ${styles.main}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label="Carboard Republic home"
          onClick={() => setMenuOpen(false)}
        >
          <Flag width={64} height={42} priority />
          <span className={styles.brandText}>
            <span className={styles.brandName}>Carboard Republic</span>
            <span className={styles.brandTagline}>
              National Government Portal
            </span>
          </span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>

        <nav
          id="primary-navigation"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
          aria-label="Primary"
        >
          <div className={styles.primaryLinks}>
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${
                  isActive(link.href) ? styles.active : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.access}>
            <p className={styles.accessLabel}>Membership access</p>

            {auth.email ? (
              <div className={styles.signedIn}>
                <span className={styles.user} title={auth.email}>
                  {auth.email}
                </span>
                <Link
                  href="/dashboard"
                  className={styles.navLink}
                  onClick={() => setMenuOpen(false)}
                >
                  Member dashboard
                </Link>
                <form action={signOut}>
                  <button type="submit" className={styles.signOut}>
                    Sign out
                  </button>
                </form>
              </div>
            ) : (
              <div className={styles.signedOut}>
                <Link
                  href="/login"
                  className={styles.navLink}
                  onClick={() => setMenuOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className={styles.navCta}
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
