import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/AuthShell";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = {
  title: "Password recovery",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      label="Account recovery"
      title="Reset your password"
      description="Enter the email address for your account and a password reset link will be sent if the account exists."
      footer={
        <p>
          Remembered your password? <Link href="/login">Return to login</Link>
        </p>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
