import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { SiteHeader } from "@/components/SiteHeader";
import { getSession } from "@/lib/session";

export default function HomePage() {
  const session = getSession();
  if (session) redirect("/dashboard");

  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader
        right={
          <Link href="/login" className="text-text hover:underline">
            Sign in
          </Link>
        }
      />

      <div className="mx-auto flex max-w-[340px] flex-col px-4 py-16">
        <div className="mb-6 flex justify-center">
          <Logo size={32} />
        </div>

        <h1 className="text-center text-2xl font-light text-text">
          Sign in to <span className="font-brand font-bold text-lettuce">lettuce</span>
        </h1>

        <div className="mt-6 rounded-lg border border-border bg-surface p-4">
          <Link
            href="/login"
            className="btn-primary flex w-full items-center justify-center py-2"
          >
            Sign in
          </Link>
          <p className="mt-3 text-center text-xs text-text-muted">
            <Link href="/api/auth/demo" className="hover:underline">
              Continue with demo account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
