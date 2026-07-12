import Link from "next/link";
import { Logo } from "@/components/Logo";

export function SiteHeader({
  right,
}: {
  right?: React.ReactNode;
}) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center gap-4 px-4">
        <Link href="/" className="shrink-0">
          <Logo size={24} />
        </Link>
        <div className="ml-auto flex items-center gap-3 text-sm">{right}</div>
      </div>
    </header>
  );
}

export function ProfileTabs({
  active,
}: {
  active: "overview" | "prototypes";
}) {
  const tabs = [
    { label: "Overview", href: "/dashboard", key: "overview" as const },
    { label: "Prototypes", href: "/dashboard/prototypes", key: "prototypes" as const },
  ];

  return (
    <nav className="flex gap-3 border-b border-border text-sm">
      {tabs.map((t) => (
        <Link
          key={t.key}
          href={t.href}
          className={`mb-[-1px] border-b-2 px-1 py-3 ${
            active === t.key
              ? "border-[#fd8c73] font-semibold text-text"
              : "border-transparent text-text-muted hover:border-border hover:text-text"
          }`}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
