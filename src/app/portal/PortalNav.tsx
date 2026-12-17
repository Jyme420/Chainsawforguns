import Link from "next/link";

/** Tabs across the top of the student portal. */
export function PortalNav({ on }: { on: "courses" | "leads" | "community" }) {
  const tab = (key: typeof on, href: string, label: string, icon: string) => (
    <Link href={href} className={`ptab${on === key ? " on" : ""}`} aria-current={on === key ? "page" : undefined}><span aria-hidden="true">{icon}</span> {label}</Link>
  );
  return (
    <nav className="ptabs" aria-label="Student portal">
      {tab("courses", "/dashboard", "My courses", "📚")}
      {tab("leads", "/leads", "Lead board", "🪓")}
      {tab("community", "/community", "Community", "💬")}
    </nav>
  );
}
