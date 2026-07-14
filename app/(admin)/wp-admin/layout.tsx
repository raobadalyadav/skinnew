"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Layers,
  Plus,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Scissors,
  CalendarCheck,
  ImageIcon,
  Users,
  BarChart2,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { href: "/wp-admin", label: "Dashboard", icon: Menu },
  { href: "/wp-admin/consultations", label: "Bookings", icon: CalendarCheck },
  { href: "/wp-admin/blogs", label: "Blogs", icon: FileText },
  { href: "/wp-admin/services", label: "Services", icon: Scissors },
  { href: "/wp-admin/pages", label: "Pages", icon: Layers },
  { href: "/wp-admin/transformations", label: "Transformations", icon: ImageIcon },
  { href: "/wp-admin/newsletters", label: "Newsletter", icon: Mail },
  { href: "/wp-admin/users", label: "Users", icon: Users },
  { href: "/wp-admin/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/wp-admin/blog/new", label: "New Blog", icon: Plus, accent: true },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Auth guard
  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground font-medium tracking-wide">Authenticating…</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") return null;

  const user = session?.user as any;

  return (
    <div className="min-h-screen bg-background flex text-foreground">

      {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full z-50 w-64 flex flex-col
        bg-card border-r border-border shadow-sm
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:z-auto
      `}>
        {/* Logo */}
        <div className="h-16 px-6 border-b border-border flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-serif text-lg tracking-tight text-card-foreground">Admin Panel</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)} className="md:hidden">
            <X size={18} />
          </Button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
          {navItems.map(({ href, label, icon: Icon, accent }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all
                  ${active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : accent
                      ? "text-primary hover:bg-primary/10"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }
                `}
              >
                <Icon size={16} className={active ? "text-primary-foreground" : "text-muted-foreground group-hover:text-accent-foreground"} />
                {label}
                {active && <ChevronRight size={14} className="ml-auto opacity-70" />}
              </Link>
            );
          })}
        </nav>

        {/* User + theme footer */}
        <div className="p-4 border-t border-border bg-card shrink-0 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold shadow-sm shrink-0">
              {user?.name?.[0]?.toUpperCase() ?? "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">{user?.name}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">{user?.role}</p>
            </div>
          </div>
          <Separator />
          <div className="flex flex-col gap-2">

            <Button
              variant="destructive"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="w-full justify-start gap-2"
            >
              <LogOut size={14} />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* ── Main Area ────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen bg-muted/20">
        {/* Top bar (mobile) */}
        <header className="md:hidden sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border px-4 h-14 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="text-muted-foreground">
            <Menu size={20} />
          </Button>
          <span className="font-serif text-lg text-foreground flex-1">Admin</span>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
