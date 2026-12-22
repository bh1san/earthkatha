import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ArticleStatus, UserRole } from "@/types/editorial";

const ROLE_WEIGHT: Record<UserRole, number> = {
  reporter: 1,
  editor: 2,
  super_admin: 3,
};

export function hasMinimumRole(role: UserRole | null | undefined, required: UserRole): boolean {
  if (!role) return false;
  return ROLE_WEIGHT[role] >= ROLE_WEIGHT[required];
}

export function canPublishArticle(role: UserRole | null | undefined): boolean {
  return role === "editor" || role === "super_admin";
}

export function canManageUsersAndSettings(role: UserRole | null | undefined): boolean {
  return role === "super_admin";
}

export function canEditArticleRecord(params: {
  role: UserRole;
  userId: string;
  articleCreatedBy?: string;
  status: ArticleStatus;
}): boolean {
  if (params.role === "super_admin" || params.role === "editor") return true;
  return (
    params.articleCreatedBy === params.userId &&
    (params.status === "draft" || params.status === "pending_review")
  );
}

export interface StaffSession {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
}

/**
 * Authoritative server-side session lookup.
 * Reads the user's role strictly from public.profiles (never JWT metadata).
 */
export async function getCurrentStaffSession(): Promise<{
  configured: boolean;
  session: StaffSession | null;
}> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { configured: false, session: null };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { configured: true, session: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .single();

  if (!profile || !profile.is_active) {
    return { configured: true, session: null };
  }

  return {
    configured: true,
    session: {
      userId: profile.id as string,
      email: profile.email as string,
      fullName: (profile.full_name as string) || "",
      role: profile.role as UserRole,
    },
  };
}
