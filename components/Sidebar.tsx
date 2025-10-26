"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/store/useStore";
import { ModeBadge } from './ModeBadge';

const reports = [
  { slug: "daily-production", name: "Daily Production" },
  { slug: "downtime-failure", name: "Downtime / Failure" },
  { slug: "operator-performance", name: "Operator Performance" },
  { slug: "yield-waste", name: "Yield & Waste" },
  { slug: "utilities-quality", name: "Utilities & Quality" },
  { slug: "labour-cost", name: "Labour Cost (Advanced)" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useStore();
  const isActive = (href: string) => pathname === href;
  const canSeeUsers = user?.role === "admin" || user?.role === "manager";

  return (
    <aside className="sidebar">
      <h1>SmartLine</h1>
      <ModeBadge />
      <div className="nav">
        <Link href="/" aria-current={isActive("/") ? "page" : undefined}>Home</Link>
        <details open>
          <summary>Reports</summary>
          <nav className="accordion">
            {reports.map(r => (
              <Link key={r.slug} href={`/reports/${r.slug}`} aria-current={isActive(`/reports/${r.slug}`) ? "page" : undefined}>
                {r.name}
              </Link>
            ))}
          </nav>
        </details>
        {canSeeUsers && (
          <Link href="/user-management" aria-current={isActive("/user-management") ? "page" : undefined}>User Management</Link>
        )}
        <Link href="/auth">Auth</Link>
      </div>
      <p className="muted" style={{marginTop:12}}>Role-aware UI • Brand #{'{'}var(--brand){'}'}</p>
    </aside>
  );
}
