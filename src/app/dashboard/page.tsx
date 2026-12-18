import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/app/auth/actions";
import { TopographicLines } from "@/components/TopographicLines";
import { createClient } from "@/utils/supabase/server";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Member dashboard",
};

export const instant = false;

type AdminMember = {
  full_name: string;
  email: string;
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError) {
    throw new Error(`Unable to verify administrator access: ${adminError.message}`);
  }

  let adminMembers: AdminMember[] = [];
  if (isAdmin) {
    const { data, error } = await supabase.rpc("admin_member_directory");
    if (error) {
      throw new Error(`Unable to load the member directory: ${error.message}`);
    }
    adminMembers = (data ?? []) as AdminMember[];
  }

  const metadata = user.user_metadata as { full_name?: unknown } | undefined;
  const fullName =
    typeof metadata?.full_name === "string" && metadata.full_name.trim()
      ? metadata.full_name.trim()
      : null;
  const emailConfirmed = Boolean(user.email_confirmed_at);

  return (
    <div className={styles.page}>
      <section className={styles.portalHeader}>
        <TopographicLines variant="mixed" strength="medium" />
        <div className={`container ${styles.headerInner}`}>
          <div>
            <p className="section-label">Member services portal</p>
            <h1 className={styles.title}>Member dashboard</h1>
            <p className={styles.lead}>
              {fullName ? `Welcome, ${fullName}.` : "Welcome, member."} This
              protected area provides your Republic account record and published
              member services.
            </p>
          </div>
          <div className={styles.sessionCard}>
            <span>Authentication status</span>
            <strong>{emailConfirmed ? "Confirmed account" : "Pending confirmation"}</strong>
          </div>
        </div>
      </section>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <p className={styles.sidebarLabel}>Portal sections</p>
          <nav className={styles.sidebarNav} aria-label="Dashboard sections">
            <a href="#identity">Identity record</a>
            <a href="#status">Membership status</a>
            <Link href="/updates">Republic postings</Link>
            <Link href="/documents">Official documents</Link>
            {isAdmin ? <a href="#member-directory">Member directory</a> : null}
            {isAdmin ? <Link href="/admin/updates">Admin: publish postings</Link> : null}
            <a href="#account">Account settings</a>
          </nav>
          <form action={signOut}>
            <button type="submit" className={styles.signOutButton}>
              Sign out
            </button>
          </form>
        </aside>

        <div className={styles.content}>
          <section id="identity" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIndex}>01</span>
              <div>
                <p className={styles.sectionEyebrow}>Member information</p>
                <h2>Identity record</h2>
              </div>
            </div>
            <dl className={styles.details}>
              <div className={styles.detailRow}>
                <dt>Email address</dt>
                <dd>{user.email ?? "Not available"}</dd>
              </div>
              <div className={styles.detailRow}>
                <dt>Full name</dt>
                <dd>{fullName ?? "Not provided"}</dd>
              </div>
              <div className={styles.detailRow}>
                <dt>User ID</dt>
                <dd className={styles.mono}>{user.id}</dd>
              </div>
              <div className={styles.detailRow}>
                <dt>Email confirmed</dt>
                <dd>{emailConfirmed ? "Yes" : "Pending confirmation"}</dd>
              </div>
            </dl>
          </section>

          <section id="status" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIndex}>02</span>
              <div>
                <p className={styles.sectionEyebrow}>Membership status</p>
                <h2>Account standing</h2>
              </div>
            </div>
            <div className={styles.statusBody}>
              <p className={styles.statusBadge}>
                <span aria-hidden="true" />
                Authenticated Supabase account
              </p>
              <p>
                Member services and official features will appear here as they
                are developed. Member records beyond Supabase Auth have not been
                created yet.
              </p>
            </div>
          </section>

          <section id="announcements" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIndex}>03</span>
              <div>
                <p className={styles.sectionEyebrow}>Announcements</p>
                <h2>Official notices</h2>
              </div>
            </div>
            <div className={styles.emptyRow}>
              <span>Register empty</span>
              <p>
                Read official notices and updates, including posts for
                confirmed-email accounts.{" "}
                <Link href="/updates" className={styles.textLink}>
                  View Republic postings
                </Link>
              </p>
            </div>
          </section>

          <section id="documents" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIndex}>04</span>
              <div>
                <p className={styles.sectionEyebrow}>Official documents</p>
                <h2>Document register</h2>
              </div>
            </div>
            <div className={styles.documentRows}>
              <Link href="/membership/oath" className={styles.documentRow}>
                <span>01</span>
                <strong>Official Membership Oath &amp; Agreement</strong>
                <span aria-hidden="true">→</span>
              </Link>
              <div className={`${styles.documentRow} ${styles.documentEmpty}`}>
                <span>—</span>
                <strong>Constitution, laws, and public regulations</strong>
                <span>Awaiting publication</span>
              </div>
            </div>
          </section>

          <section id="account" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIndex}>05</span>
              <div>
                <p className={styles.sectionEyebrow}>Account settings</p>
                <h2>Security and access</h2>
              </div>
            </div>
            <p className={styles.accountText}>
              No self-service account settings are published yet. Password
              recovery remains available through the official recovery flow.
            </p>
            <Link href="/forgot-password" className={styles.textLink}>
              Request password recovery
            </Link>
          </section>

          {isAdmin ? (
            <section id="member-directory" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionIndex}>06</span>
                <div>
                  <p className={styles.sectionEyebrow}>Administrator tools</p>
                  <h2>Member directory</h2>
                </div>
              </div>
              <p className={styles.directoryNote}>
                Registered account names and email addresses are visible to
                administrators only. Passwords and login credentials are never
                included.
              </p>
              {adminMembers.length ? (
                <div className={styles.memberTableWrap}>
                  <table className={styles.memberTable}>
                    <caption className="sr-only">
                      Registered member names and email addresses
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Email address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminMembers.map((member, index) => (
                        <tr key={`${member.email}-${index}`}>
                          <td>{member.full_name}</td>
                          <td>{member.email}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className={styles.directoryEmpty}>
                  No registered accounts were found.
                </p>
              )}
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
