import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Flag";
import { MembershipOath } from "@/components/MembershipOath";
import { PageHeader } from "@/components/PageHeader";
import { OATH_VERSION } from "@/lib/membership-oath";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Membership Oath & Agreement",
  description:
    "The official membership oath and agreement of the Carboard Republic.",
};

export default function OathPage() {
  return (
    <>
      <PageHeader
        label="Official document"
        title="Membership oath & agreement"
        description="The agreement reviewed and accepted during member registration. A dated acceptance record is kept for each member."
      >
        <Flag width={72} height={48} />
      </PageHeader>

      <div className={styles.page}>
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.documentWrap}>
              <MembershipOath />
            </div>

            <aside className={styles.control}>
              <p className={styles.controlLabel}>Document control</p>
              <dl className={styles.controlList}>
                <div>
                  <dt>Classification</dt>
                  <dd>Official government record</dd>
                </div>
                <div>
                  <dt>Version</dt>
                  <dd>{OATH_VERSION}</dd>
                </div>
                <div>
                  <dt>Acceptance</dt>
                  <dd>Required for member registration</dd>
                </div>
              </dl>
              <p className={styles.note}>
                This page is provided for review. Registration presents the full
                agreement for acceptance before an account is created.
              </p>
              <Link href="/register" className="button button-dark">
                Begin registration
              </Link>
            </aside>
          </div>

          <div className={styles.actions}>
            <a href="#oath-document">Back to top of document</a>
          </div>
        </div>
      </div>
    </>
  );
}
