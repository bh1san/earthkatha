"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileEdit,
  FilePlus2,
  FileText,
  FolderKanban,
  Handshake,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Megaphone,
  Menu,
  Radio,
  Settings,
  ShieldCheck,
  Star,
  Tag,
  Users,
  Video,
  X,
} from "lucide-react";
import { EarthKathaLogo } from "@/components/brand/EarthKathaLogo";

interface NavGroup {
  label: string;
  items: {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    match?: (pathname: string, sp: URLSearchParams) => boolean;
  }[];
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
      { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Editorial",
    items: [
      {
        label: "Articles",
        href: "/admin/articles",
        icon: FileText,
        match: (p, sp) => p === "/admin/articles" && !sp.get("status") && !sp.get("filter"),
      },
      { label: "Create Article", href: "/admin/articles/new", icon: FilePlus2 },
      {
        label: "Drafts",
        href: "/admin/articles?status=draft",
        icon: FileEdit,
        match: (p, sp) => p === "/admin/articles" && sp.get("status") === "draft",
      },
      {
        label: "Pending Review",
        href: "/admin/articles?status=pending_review",
        icon: ClipboardList,
        match: (p, sp) => p === "/admin/articles" && sp.get("status") === "pending_review",
      },
      {
        label: "Scheduled",
        href: "/admin/articles?status=scheduled",
        icon: CalendarClock,
        match: (p, sp) => p === "/admin/articles" && sp.get("status") === "scheduled",
      },
      {
        label: "Published",
        href: "/admin/articles?status=published",
        icon: CheckCircle2,
        match: (p, sp) => p === "/admin/articles" && sp.get("status") === "published",
      },
      {
        label: "Breaking News",
        href: "/admin/articles?filter=breaking",
        icon: Radio,
        match: (p, sp) => p === "/admin/articles" && sp.get("filter") === "breaking",
      },
      {
        label: "Featured News",
        href: "/admin/articles?filter=featured",
        icon: Star,
        match: (p, sp) => p === "/admin/articles" && sp.get("filter") === "featured",
      },
    ],
  },
  {
    label: "Taxonomy & Media",
    items: [
      { label: "Categories", href: "/admin/categories", icon: FolderKanban },
      { label: "Tags", href: "/admin/tags", icon: Tag },
      { label: "Media Library", href: "/admin/media", icon: ImageIcon },
      { label: "Video Management", href: "/admin/videos", icon: Video },
      { label: "Authors", href: "/admin/authors", icon: Users },
    ],
  },
  {
    label: "Monetization",
    items: [
      { label: "Advertisements", href: "/admin/ads", icon: Megaphone },
      { label: "Sponsored Content", href: "/admin/sponsored", icon: Handshake },
      { label: "Newsletter", href: "/admin/newsletter", icon: Mail },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Users and Roles", href: "/admin/users", icon: ShieldCheck },
      { label: "Settings", href: "/admin/settings", icon: Settings },
      { label: "Activity Logs", href: "/admin/logs", icon: Activity },
    ],
  },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname() ?? "/admin";
  const searchParams = useSearchParams();

  return (
    <div className="flex flex-col h-full bg-ek-ink text-ek-cream">
      <div className="px-5 py-4 border-b border-ek-cream/15 flex items-center justify-between gap-2">
        <Link href="/admin" onClick={onNavigate} className="inline-flex flex-col gap-0.5">
          <EarthKathaLogo variant="compact" tone="dark" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ek-gold">
            Newsroom CMS
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-5" aria-label="Admin navigation">
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ek-cream/45">
              {group.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = item.match
                  ? item.match(pathname, searchParams)
                  : pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={`flex items-center gap-2.5 px-2.5 py-2 text-[13px] font-medium transition-colors ${
                        active
                          ? "bg-ek-red text-white"
                          : "text-ek-cream/80 hover:bg-ek-cream/10 hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="px-4 py-3.5 border-t border-ek-cream/15 bg-black/15 text-[11px]">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-ek-cream">Admin Preview</span>
          <span className="px-1.5 py-0.5 bg-ek-gold/20 text-ek-gold text-[10px] uppercase tracking-wider font-bold">
            Demo
          </span>
        </div>
        <p className="text-ek-cream/55 mt-1">Supabase Auth wires in Phase 4.</p>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F4F5F6] text-ek-text">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen border-r border-ek-ink">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ek-ink/60"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-64 max-w-[85vw] h-full shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin sidebar"
                className="absolute top-3 right-3 z-20 p-1.5 text-ek-cream/80 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 bg-ek-white border-b border-ek-line px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-1.5 border border-ek-line text-ek-ink hover:bg-ek-cream cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-ek-muted">
              <span className="h-2 w-2 rounded-full bg-ek-gold" aria-hidden="true" />
              <span>
                <strong className="text-ek-ink">Demo CMS Mode:</strong> Uses sample data &amp; browser autosave until Supabase connects in Phase 4.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/admin/articles/new"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-ek-red text-white hover:bg-[#9c3b2c] transition-colors"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New Article</span>
            </Link>
            <Link
              href="/en"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-ek-line text-ek-ink hover:border-ek-ink transition-colors"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[92rem] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
