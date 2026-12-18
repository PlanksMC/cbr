import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <AuthShell
      label="Member access"
      title="Log in"
      description="Sign in to access your Carboard Republic member account."
      footer={
        <>
          <p>
            New to the Republic? <Link href="/register">Create a member account</Link>
          </p>
          <p>
            <Link href="/forgot-password">Forgot your password?</Link>
          </p>
        </>
      }
    >
      <Suspense fallback={<p className="auth-loading">Loading form…</p>}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
