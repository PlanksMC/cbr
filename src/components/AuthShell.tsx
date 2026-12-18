import type { ReactNode } from "react";
import { Flag } from "./Flag";
import { TopographicLines } from "./TopographicLines";
import styles from "./AuthShell.module.css";

type AuthShellProps = {
  label: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({
  label,
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <section className={styles.page}>
      <TopographicLines variant="mixed" strength="medium" />
      <div className={`container ${styles.layout}`}>
        <aside className={styles.identity}>
          <div className={styles.identityTop}>
            <Flag width={72} height={48} priority />
            <p className={styles.official}>Official government website</p>
          </div>

          <div>
            <p className={styles.identityEyebrow}>Member services</p>
            <h2 className={styles.identityTitle}>Secure access to the Republic</h2>
            <p className={styles.identityText}>
              Republic accounts provide access to membership information, official
              documents, and member services published on this portal.
            </p>
          </div>

          <div className={styles.motto}>
            <span className={styles.mottoRule} />
            <span>Loyalty, Unity, and Freedom</span>
          </div>
        </aside>

        <div className={styles.panel}>
          <div className={styles.panelMark}>
            <span>CR</span>
            <span>Official member access</span>
          </div>

          <p className="section-label">{label}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>

          {children}

          {footer ? <div className={styles.footer}>{footer}</div> : null}
        </div>
      </div>
    </section>
  );
}
