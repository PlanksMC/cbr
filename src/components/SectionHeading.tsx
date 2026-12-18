import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  label,
  title,
  description,
  light = false,
  className = "",
  children,
}: SectionHeadingProps) {
  return (
    <div className={`${styles.heading} ${light ? styles.light : ""} ${className}`}>
      <p className={`section-label ${light ? "light" : ""}`}>{label}</p>
      <h2 className={styles.title}>{title}</h2>
      {description ? <p className={styles.description}>{description}</p> : null}
      {children}
    </div>
  );
}
