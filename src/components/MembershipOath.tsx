import { NATIONAL_MOTTO, OATH_VERSION } from "@/lib/membership-oath";
import styles from "./MembershipOath.module.css";

const nationalSecurityItems = [
  "I will not spy on, gather intelligence for, or secretly assist any foreign nation or rival organization against the Carboard Republic.",
  "I will not leak classified government information, military plans, private discussions, or confidential documents.",
  "I will not knowingly provide assistance to individuals or organizations attempting to undermine the Republic.",
  "I will immediately report any suspected espionage, sabotage, betrayal, or threats against the Republic to the appropriate government authority.",
  "I will not participate in unauthorized attempts to infiltrate or overthrow the government.",
];

const citizenResponsibilityItems = [
  "Respect the Carboard Republic, its flag, its government, and its citizens.",
  "Follow all officially established laws and regulations.",
  "Avoid acts of sabotage, treason, or deliberate destruction of Republic property.",
  "Respect fellow citizens and their rights.",
  "Maintain the integrity and reputation of the Republic.",
  "Not falsely represent themselves as an authorized government official.",
];

const foreignRelationsItems = [
  "Members may not secretly negotiate agreements with rival nations on behalf of the Republic.",
  "Members may not enter into agreements that compromise the Republic's independence or security.",
  "Members must disclose any official positions held within rival nations when required by the government.",
  "Membership in another nation does not automatically constitute betrayal, but conflicting allegiances must be disclosed.",
];

const treasonItems = [
  "Espionage against the Carboard Republic.",
  "Deliberately leaking classified information.",
  "Assisting an enemy in an attempt to harm the Republic.",
  "Sabotaging government operations.",
  "Attempting to overthrow the established government through unauthorized means.",
  "Knowingly conspiring with others to commit any of the above acts.",
];

const membershipItems = [
  "Membership is a privilege and carries responsibilities.",
  "The government reserves the right to suspend or revoke membership for serious violations of this agreement.",
  "Members may voluntarily resign from the Republic.",
  "No member shall be punished solely for expressing a peaceful disagreement with government leadership.",
  "All members are entitled to fair consideration before permanent expulsion.",
];

export function MembershipOath({ compact = false }: { compact?: boolean }) {
  return (
    <article
      id="oath-document"
      className={`${styles.document} ${compact ? styles.compact : ""}`}
    >
      <div className={styles.head}>
        <p className={styles.republic}>THE CARBOARD REPUBLIC</p>
        <h2 className={styles.title}>OFFICIAL MEMBERSHIP OATH &amp; AGREEMENT</h2>
        <div className={styles.meta}>
          <span>National Motto: {NATIONAL_MOTTO}</span>
          <span>Document Classification: OFFICIAL – GOVERNMENT RECORD</span>
        </div>
      </div>

      <p className={styles.intro}>
        By signing this document, I voluntarily request admission into the Carboard
        Republic and agree to uphold the following laws, responsibilities, and
        obligations as a citizen and member of the Republic.
      </p>

      <section className={styles.article}>
        <h3 className={styles.articleTitle}>Article I – Oath of Allegiance</h3>
        <p>
          I solemnly swear (or affirm) that I will remain loyal to the Carboard
          Republic, respect its flag, uphold its laws, and defend its sovereignty
          against all threats, both foreign and domestic.
        </p>
        <p>
          I recognize the authority of the Republic&apos;s government and agree to
          respect its established leadership.
        </p>
      </section>

      <section className={styles.article}>
        <h3 className={styles.articleTitle}>Article II – National Security</h3>
        <p>As a member of the Carboard Republic, I agree to the following:</p>
        <ol className={styles.list}>
          {nationalSecurityItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className={styles.article}>
        <h3 className={styles.articleTitle}>Article III – Citizen Responsibilities</h3>
        <p>Every member agrees to:</p>
        <ol className={styles.list}>
          {citizenResponsibilityItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className={styles.article}>
        <h3 className={styles.articleTitle}>Article IV – Foreign Relations</h3>
        <ol className={styles.list}>
          {foreignRelationsItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className={styles.article}>
        <h3 className={styles.articleTitle}>Article V – Treason and Betrayal</h3>
        <p>The following actions may constitute grounds for investigation, suspension, or removal from membership:</p>
        <ul className={styles.bullets}>
          {treasonItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          All accusations must be reviewed by the appropriate government authority
          before disciplinary action is taken.
        </p>
      </section>

      <section className={styles.article}>
        <h3 className={styles.articleTitle}>Article VI – Membership and Expulsion</h3>
        <ol className={styles.list}>
          {membershipItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className={styles.article}>
        <h3 className={styles.articleTitle}>Article VII – Final Declaration</h3>
        <p>
          By signing below, I acknowledge that I have read, understood, and agreed
          to the terms of this agreement.
        </p>
        <p>
          I pledge my loyalty to the Carboard Republic and recognize my
          responsibility to protect its independence, unity, citizens, and national
          interests.
        </p>
        <p className={styles.declaration}>I hereby accept membership into the Carboard Republic.</p>
      </section>

      <footer className={styles.footer}>
        <span>BY ORDER OF THE GOVERNMENT OF THE CARBOARD REPUBLIC</span>
        <span>END OF DOCUMENT</span>
        <span>Version {OATH_VERSION}</span>
      </footer>
    </article>
  );
}
