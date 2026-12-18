import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

/**
 * Server-side authorization gate for administrative areas.
 * The role check runs through an RLS-safe database function; UI hiding is never
 * treated as the security boundary.
 */
export async function requireAdmin(next = "/admin/updates") {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(next)}`);
  }

  const { data, error } = await supabase.rpc("is_admin");

  if (error) {
    throw new Error(`Unable to verify administrator access: ${error.message}`);
  }

  if (data !== true) {
    redirect("/dashboard?error=admin-access");
  }

  return { supabase, user };
}
