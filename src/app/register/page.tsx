import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/AuthShell";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <AuthShell
      label="Member registration"
      title="Create an account"
      description="Register in two steps: create your account details, then review and accept the official membership oath. You may need to confirm your email address before signing in."
      footer={
        <>
          <p>
            Already registered? <Link href="/login">Log in</Link>
          </p>
          <p>
            Review the <Link href="/membership/oath">membership oath</Link> before
            applying.
          </p>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
