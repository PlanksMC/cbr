"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { recordOathAcceptanceForUser } from "@/utils/supabase/oath";
import { OATH_VERSION } from "@/lib/membership-oath";

export type AuthActionState = {
  error?: string;
  message?: string;
};

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function getOrigin() {
  const headerStore = await headers();
  const origin = headerStore.get("origin");
  if (origin) return origin;

  const forwardedHost = headerStore.get("x-forwarded-host");
  const forwardedProto = headerStore.get("x-forwarded-proto") ?? "https";
  if (forwardedHost) return `${forwardedProto}://${forwardedHost}`;

  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export async function signIn(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = getString(formData, "email");
  const password = getString(formData, "password");
  const next = getString(formData, "next") || "/dashboard";

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  // Reconcile the acceptance captured at registration into the auditable table
  // once the member has an authenticated session.
  await recordOathAcceptanceForUser(data.user);

  revalidatePath("/", "layout");
  redirect(next.startsWith("/") ? next : "/dashboard");
}

export async function signUp(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const fullName = getString(formData, "fullName");
  const email = getString(formData, "email");
  const password = getString(formData, "password");
  const confirmPassword = getString(formData, "confirmPassword");
  const oathAccepted = getString(formData, "oathAccepted");
  const oathVersion = getString(formData, "oathVersion");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  if (oathAccepted !== "true") {
    return {
      error: "You must review and accept the membership oath to register.",
    };
  }

  if (oathVersion !== OATH_VERSION) {
    return {
      error:
        "The membership oath has been updated. Please review the current version and try again.",
    };
  }

  const acceptedAt = new Date().toISOString();
  const supabase = await createClient();
  const origin = await getOrigin();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/confirm`,
      data: {
        full_name: fullName || undefined,
        oath_accepted: true,
        oath_version: oathVersion,
        oath_accepted_at: acceptedAt,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  // If email confirmation is disabled, Supabase returns a session immediately.
  if (data.session) {
    await recordOathAcceptanceForUser(data.user);
  }

  return {
    message:
      "Registration submitted. Check your email for a confirmation link before signing in.",
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function requestPasswordReset(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = getString(formData, "email");

  if (!email) {
    return { error: "Email is required." };
  }

  const supabase = await createClient();
  const origin = await getOrigin();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/confirm?next=/account/reset-password`,
  });

  if (error) {
    return { error: error.message };
  }

  return {
    message:
      "If an account exists for that email address, a password reset link has been sent.",
  };
}
