import type { ReactNode } from "react";
import { TopographicLines } from "./TopographicLines";
import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  label: string;
  title: string;
  description?: string;
  children?: ReactNode;
  topographic?: boolean;
  className?: string;
};

export function PageHeader({
  label,
  title,
  description,
  children,
  topographic = true,
  className = "",
}: PageHeaderProps) {
  return (
    <section className={`${styles.header} ${className}`}>
      {topographic ? (
        <TopographicLines variant="mixed" strength="subtle" />
      ) : null}
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="section-label">{label}</p>
          <h1 className={styles.title}>{title}</h1>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
        {children ? <div className={styles.aside}>{children}</div> : null}
      </div>
    </section>
  );
}
