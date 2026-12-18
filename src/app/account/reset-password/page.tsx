import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/AuthShell";
import { createClient } from "@/utils/supabase/server";
import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = {
  title: "Set new password",
};

export const instant = false;

export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?error=Please%20use%20your%20password%20reset%20link%20to%20continue.");
  }

  return (
    <AuthShell
      label="Account recovery"
      title="Set a new password"
      description="Choose a new password for your Carboard Republic account."
      footer={
        <p>
          Need a new link?{" "}
          <Link href="/forgot-password">Request password recovery</Link>
        </p>
      }
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
