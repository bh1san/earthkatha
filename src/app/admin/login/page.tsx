"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { EarthKathaLogo } from "@/components/brand/EarthKathaLogo";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/env";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [mode, setMode] = useState<"signin" | "recover">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setMessage({
        type: "error",
        text: "Supabase environment variables are not configured yet. Add them in .env.local or Vercel Project Settings.",
      });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      if (mode === "recover") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/admin/login`,
        });
        if (error) throw error;
        setMessage({
          type: "success",
          text: "If an account exists for that email, a password recovery link has been sent.",
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/admin");
        router.refresh();
      }
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Authentication failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 sm:py-14">
      <div className="bg-ek-white border border-ek-line shadow-sm p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-2 items-center text-center pb-4 border-b border-ek-line">
          <EarthKathaLogo variant="compact" tone="light" />
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red mt-1">
            Newsroom Staff Access
          </p>
          <h1 className="font-editorial text-2xl font-bold text-ek-ink">
            {mode === "signin" ? "Sign in to CMS" : "Password Recovery"}
          </h1>
        </div>

        {!configured && (
          <div className="bg-ek-gold/20 border-l-4 border-ek-gold p-3.5 text-xs text-ek-ink flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <strong>Configuration Required:</strong> Supabase Auth is not connected in this demo preview. Set{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to activate live sign-in.
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-muted">
            Work Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@earthkatha.com"
              className="px-3.5 py-2.5 text-sm font-normal normal-case text-ek-ink border border-ek-line-strong bg-ek-cream/30 focus:outline-none focus:border-ek-red"
            />
          </label>

          {mode === "signin" && (
            <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-muted">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="px-3.5 py-2.5 text-sm font-normal normal-case text-ek-ink border border-ek-line-strong bg-ek-cream/30 focus:outline-none focus:border-ek-red"
              />
            </label>
          )}

          {message && (
            <p
              className={`text-xs p-3 border ${
                message.type === "error"
                  ? "bg-red-50 text-ek-red border-red-200"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
              }`}
            >
              {message.text}
            </p>
          )}

          <Button type="submit" variant="primary" disabled={loading || !configured} className="w-full">
            <Lock className="h-4 w-4" />
            {loading
              ? "Please wait…"
              : mode === "signin"
                ? "Sign In"
                : "Send Recovery Link"}
          </Button>
        </form>

        <div className="flex items-center justify-between text-xs pt-2 border-t border-ek-line">
          <button
            type="button"
            onClick={() => {
              setMode((m) => (m === "signin" ? "recover" : "signin"));
              setMessage(null);
            }}
            className="text-ek-red font-semibold hover:underline cursor-pointer"
          >
            {mode === "signin" ? "Forgot password?" : "Back to sign in"}
          </button>
          <Link href="/admin" className="inline-flex items-center gap-1 text-ek-muted hover:text-ek-ink">
            <ArrowLeft className="h-3 w-3" />
            Demo CMS
          </Link>
        </div>

        <p className="text-[11px] text-ek-muted flex items-center gap-1.5 justify-center">
          <ShieldCheck className="h-3.5 w-3.5 text-ek-ink" />
          Protected by Supabase Auth &amp; PostgreSQL Row Level Security
        </p>
      </div>
    </div>
  );
}
