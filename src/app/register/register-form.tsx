"use client";

import { useRef, useState } from "react";
import { useActionState } from "react";
import { signUp, type AuthActionState } from "@/app/auth/actions";
import { MembershipOath } from "@/components/MembershipOath";
import { OATH_VERSION } from "@/lib/membership-oath";
import styles from "@/app/auth/auth.module.css";
import formStyles from "./register-form.module.css";

const initialState: AuthActionState = {};

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(signUp, initialState);
  const [step, setStep] = useState<1 | 2>(1);
  const formRef = useRef<HTMLFormElement>(null);

  function continueToOath() {
    const form = formRef.current;
    if (!form) return;

    const fields = form.querySelectorAll<HTMLInputElement>("[data-step-one]");
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return;
      }
    }

    setStep(2);
  }

  return (
    <form ref={formRef} action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}
      {state.message ? <p className={styles.message}>{state.message}</p> : null}

      <div className={formStyles.progress} aria-label="Registration progress">
        <span className={step === 1 ? formStyles.active : ""}>
          1. Account details
        </span>
        <span className={step === 2 ? formStyles.active : ""}>
          2. Oath review
        </span>
      </div>

      <div hidden={step !== 1}>
        <div className={styles.field}>
          <label htmlFor="fullName" className={styles.label}>
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            className={styles.input}
            maxLength={120}
            data-step-one
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={styles.input}
            data-step-one
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            className={styles.input}
            data-step-one
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword" className={styles.label}>
            Confirm password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            className={styles.input}
            data-step-one
          />
        </div>
      </div>

      <div hidden={step !== 2}>
        <div className={formStyles.oathIntro}>
          <p className={formStyles.oathNote}>
            Review the official membership agreement below. You must accept it to
            complete registration.
          </p>
          <a
            href="/membership/oath"
            target="_blank"
            rel="noopener noreferrer"
            className={formStyles.fullDocumentLink}
          >
            Open full document in a new tab
          </a>
        </div>

        <div className={formStyles.oathScroll}>
          <MembershipOath compact />
        </div>

        <label className={formStyles.acceptance}>
          <input
            type="checkbox"
            name="oathAccepted"
            value="true"
            required
            className={formStyles.checkbox}
          />
          <span>
            I have read, understood, and accept the Official Membership Oath &amp;
            Agreement of the Carboard Republic, version {OATH_VERSION}.
          </span>
        </label>
      </div>

      <input type="hidden" name="oathVersion" value={OATH_VERSION} />

      <div className={styles.actions}>
        {step === 1 ? (
          <button
            type="button"
            className="button button-primary"
            onClick={continueToOath}
          >
            Continue to oath review
          </button>
        ) : (
          <>
            <button type="submit" className="button button-primary" disabled={pending}>
              {pending ? "Submitting..." : "Accept and create account"}
            </button>
            <button
              type="button"
              className={formStyles.backButton}
              onClick={() => setStep(1)}
              disabled={pending}
            >
              Back to account details
            </button>
          </>
        )}
      </div>
    </form>
  );
}
