import { createClient } from "@supabase/supabase-js";
import { publicEnv } from "@/lib/env";

/**
 * SERVER-ONLY Supabase service-role client.
 * Bypasses RLS — use strictly inside validated server routes for admin ops,
 * activity logging, and scheduled jobs. NEVER import from client components.
 */
export function createSupabaseAdminClient() {
  if (typeof window !== "undefined") {
    throw new Error("createSupabaseAdminClient() cannot be called in the browser.");
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!publicEnv.supabaseUrl || !serviceRoleKey) {
    return null;
  }

  return createClient(publicEnv.supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
