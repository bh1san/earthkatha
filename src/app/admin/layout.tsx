import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { ToastProvider } from "@/components/admin/ToastProvider";

export const metadata: Metadata = {
  title: {
    default: "Newsroom CMS | EarthKatha Admin",
    template: "%s | EarthKatha CMS",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <Suspense fallback={<div className="min-h-screen bg-[#F4F5F6]" />}>
        <AdminShell>{children}</AdminShell>
      </Suspense>
    </ToastProvider>
  );
}
