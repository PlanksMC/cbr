import { type EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { recordOathAcceptanceForUser } from "@/utils/supabase/oath";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = searchParams.get("next") ?? "/dashboard";

  const redirectTo = (path: string) => {
    const url = new URL(path, origin);
    return NextResponse.redirect(url);
  };

  const supabase = await createClient();

  const finish = async (user: { id: string; user_metadata?: Record<string, unknown> | null } | null) => {
    await recordOathAcceptanceForUser(user);
    return redirectTo(next.startsWith("/") ? next : "/dashboard");
  };

  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return finish(data.user);
    }
  }

  if (tokenHash && type) {
    const { data, error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });
    if (!error) {
      return finish(data.user);
    }
  }

  return redirectTo("/login?error=Unable%20to%20verify%20your%20link.%20Please%20try%20again.");
}
