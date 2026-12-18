"use server";

import { revalidatePath } from "next/cache";
import {
  isUpdateAudience,
  isUpdateStatus,
} from "@/lib/republic-updates";
import { requireAdmin } from "@/utils/supabase/admin";

export type UpdateActionState = {
  error?: string;
  message?: string;
};

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function revalidatePostingPages() {
  revalidatePath("/updates");
  revalidatePath("/admin/updates");
  revalidatePath("/");
}

export async function createRepublicUpdate(
  _previousState: UpdateActionState,
  formData: FormData
): Promise<UpdateActionState> {
  const { supabase, user } = await requireAdmin();
  const title = getString(formData, "title");
  const summary = getString(formData, "summary");
  const body = getString(formData, "body");
  const audienceValue = getString(formData, "audience");
  const statusValue = getString(formData, "status");

  if (!title || title.length > 160) {
    return { error: "Enter a title between 1 and 160 characters." };
  }

  if (summary.length > 300) {
    return { error: "Keep the summary to 300 characters or fewer." };
  }

  if (!body || body.length > 8000) {
    return { error: "Enter a post body between 1 and 8,000 characters." };
  }

  if (!isUpdateAudience(audienceValue)) {
    return { error: "Choose a valid posting audience." };
  }

  if (!isUpdateStatus(statusValue)) {
    return { error: "Choose whether to save a draft or publish the post." };
  }

  const publishedAt =
    statusValue === "published" ? new Date().toISOString() : null;
  const { error } = await supabase.from("republic_updates").insert({
    title,
    summary: summary || null,
    body,
    audience: audienceValue,
    status: statusValue,
    published_at: publishedAt,
    created_by: user.id,
    updated_by: user.id,
  });

  if (error) {
    return { error: `Unable to save the posting: ${error.message}` };
  }

  revalidatePostingPages();

  return {
    message:
      statusValue === "published"
        ? "Posting published successfully."
        : "Draft saved successfully.",
  };
}

export async function publishRepublicUpdate(
  _previousState: UpdateActionState,
  formData: FormData
): Promise<UpdateActionState> {
  const { supabase, user } = await requireAdmin();
  const updateId = getString(formData, "updateId");

  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(updateId)) {
    return { error: "Choose a valid draft to publish." };
  }

  const { data, error } = await supabase
    .from("republic_updates")
    .update({
      status: "published",
      published_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq("id", updateId)
    .eq("status", "draft")
    .select("id")
    .maybeSingle();

  if (error) {
    return { error: `Unable to publish the draft: ${error.message}` };
  }

  if (!data) {
    return { error: "This draft no longer exists or has already been published." };
  }

  revalidatePostingPages();
  return { message: "Posting published successfully." };
}

export async function deleteRepublicUpdate(
  _previousState: UpdateActionState,
  formData: FormData
): Promise<UpdateActionState> {
  const { supabase } = await requireAdmin();
  const updateId = getString(formData, "updateId");

  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(updateId)) {
    return { error: "Choose a valid posting to delete." };
  }

  const { data, error } = await supabase
    .from("republic_updates")
    .delete()
    .eq("id", updateId)
    .select("id")
    .maybeSingle();

  if (error) {
    return { error: `Unable to delete the posting: ${error.message}` };
  }

  if (!data) {
    return { error: "This posting no longer exists or has already been deleted." };
  }

  revalidatePostingPages();
  return { message: "Posting deleted successfully." };
}
