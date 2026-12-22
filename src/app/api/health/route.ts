import { NextResponse } from "next/server";
import { isR2Configured, isSupabaseConfigured } from "@/lib/env";

export async function GET() {
  const supabaseConfigured = isSupabaseConfigured();
  const r2Configured = isR2Configured();

  return NextResponse.json({
    status: "ok",
    service: "earthkatha",
    mode: supabaseConfigured ? "live" : "demo",
    integrations: {
      supabase: supabaseConfigured ? "configured" : "not_configured",
      cloudflare_r2: r2Configured ? "configured" : "not_configured",
    },
    timestamp: new Date().toISOString(),
  });
}
