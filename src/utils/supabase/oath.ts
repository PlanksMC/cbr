import { createClient } from "@/utils/supabase/server";

type AcceptanceInput = {
  userId: string;
  oathVersion: string;
  acceptedAt: string;
};

type MetadataUser = {
  id: string;
  user_metadata?: Record<string, unknown> | null;
};

export function oathAcceptanceFromMetadata(
  metadata: Record<string, unknown> | null | undefined
): { oathVersion: string; acceptedAt: string } | null {
  if (!metadata || metadata.oath_accepted !== true) return null;

  const oathVersion =
    typeof metadata.oath_version === "string" ? metadata.oath_version : null;

  if (!oathVersion) return null;

  const acceptedAt =
    typeof metadata.oath_accepted_at === "string"
      ? metadata.oath_accepted_at
      : new Date().toISOString();

  return { oathVersion, acceptedAt };
}

export async function recordOathAcceptance(
  input: AcceptanceInput
): Promise<boolean> {
  const supabase = await createClient();

  // ignoreDuplicates avoids an UPDATE path. Acceptance records are immutable
  // once written; RLS intentionally provides no UPDATE or DELETE policy.
  const { error } = await supabase.from("membership_oath_acceptances").upsert(
    {
      user_id: input.userId,
      oath_version: input.oathVersion,
      accepted_at: input.acceptedAt,
    },
    {
      onConflict: "user_id,oath_version",
      ignoreDuplicates: true,
    }
  );

  if (error) {
    // The migration may not be applied yet. Do not break authentication.
    console.warn("Unable to record membership oath acceptance:", error.message);
    return false;
  }

  return true;
}

export async function recordOathAcceptanceForUser(
  user: MetadataUser | null | undefined
): Promise<boolean> {
  if (!user) return false;

  const acceptance = oathAcceptanceFromMetadata(user.user_metadata);
  if (!acceptance) return false;

  return recordOathAcceptance({
    userId: user.id,
    ...acceptance,
  });
}
