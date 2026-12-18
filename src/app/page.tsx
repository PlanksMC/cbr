import Link from "next/link";
import { Flag } from "@/components/Flag";
import { SectionHeading } from "@/components/SectionHeading";
import { TopographicLines } from "@/components/TopographicLines";
import styles from "./page.module.css";

const portalSections = [
  {
    href: "/government",
    number: "01",
    title: "Government and institutions",
    description: "Explore public offices, institutional information, and government records.",
  },
  {
    href: "/national-defense",
    number: "02",
    title: "National defense",
    description: "Read authorized public information and releases from National Defense.",
  },
  {
    href: "/updates",
    number: "03",
    title: "Republic postings",
    description: "Browse public notices and updates for confirmed-email members.",
  },
  {
    href: "/membership",
    number: "04",
    title: "Membership",
    description: "Register, sign in, and find member services and account help.",
  },
  {
    href: "/documents",
    number: "05",
    title: "Official documents",
    description: "Read the membership oath and browse the public document register.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <TopographicLines variant="mixed" strength="medium" />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>
              <span className={styles.heroRule} />
              Official government portal
            </p>
            <h1 className={styles.heroTitle}>The Carboard Republic</h1>
            <p className={styles.heroMotto}>Loyalty, Unity, and Freedom</p>
            <p className={styles.heroLead}>
              Find government information, national defense releases, official
              postings, and member services in one clear portal.
            </p>
            <div className={styles.heroActions}>
              <Link href="#directory" className="button button-primary">
                Browse sections
              </Link>
              <Link href="/membership" className="button button-secondary">
                Membership
              </Link>
            </div>
          </div>

          <div className={styles.heroStandard}>
            <div className={styles.standardHead}>
              <span>National standard</span>
              <span>CR — 01</span>
            </div>
            <div className={styles.standardFlag}>
              <Flag width={360} height={240} priority />
            </div>
            <div className={styles.standardFoot}>
              <p>Flag of the Carboard Republic</p>
              <p>Official public portal</p>
            </div>
          </div>
        </div>
      </section>

      <section id="directory" className={styles.directory}>
        <div className={`container ${styles.directoryInner}`}>
          <SectionHeading
            label="Portal directory"
            title="Where would you like to go?"
            description="Each government area has its own page. Choose a section to go directly to the information you need."
            light
          />
          <nav className={styles.directoryGrid} aria-label="Portal sections">
            {portalSections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className={styles.directoryCard}
              >
                <span className={styles.cardNumber}>{section.number}</span>
                <span className={styles.cardCopy}>
                  <strong>{section.title}</strong>
                  <span>{section.description}</span>
                </span>
                <span className={styles.cardArrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
          <p className={styles.directoryFooter}>
            Member? <Link href="/dashboard">Go to your dashboard</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
