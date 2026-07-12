import Link from "next/link";
import { BrandScene } from "@/components/BrandScene";
import { Logo } from "@/components/Logo";
import { SiteHeader } from "@/components/SiteHeader";
import { figmaConfigured } from "@/lib/figma";

export default function LoginPage() {
  const configured = figmaConfigured();

  return (
    <main className="relative min-h-screen bg-surface">
      <BrandScene />
      <SiteHeader
        right={
          <Link href="/" className="text-text-muted hover:text-text hover:underline">
            Home
          </Link>
        }
      />

      <div className="relative mx-auto flex max-w-[340px] flex-col px-4 py-16">
        <div className="mb-6 flex justify-center">
          <Logo size={32} />
        </div>

        <h1 className="text-center text-2xl font-light text-text">
          Sign in to <span className="font-brand font-bold text-lettuce">lettuce</span>
        </h1>

        <div className="mt-6 rounded-lg border border-border bg-surface p-4">
          <a
            href="/api/auth/figma/login"
            aria-disabled={!configured}
            className={`flex w-full items-center justify-center gap-2 py-2 text-sm font-medium ${
              configured
                ? "btn-primary"
                : "pointer-events-none cursor-not-allowed bg-surface-subtle text-text-muted"
            }`}
          >
            <FigmaGlyph />
            Sign in with Figma
          </a>

          <div className="my-4 border-t border-border" />

          <a
            href="/api/auth/demo"
            className="btn-secondary flex w-full items-center justify-center py-2"
          >
            Demo account
          </a>

          {!configured ? (
            <p className="mt-4 text-center text-xs text-text-muted">
              Figma OAuth not configured. Use demo or set{" "}
              <code className="rounded border border-border bg-surface-subtle px-1">
                FIGMA_CLIENT_ID
              </code>{" "}
              in <code className="rounded border border-border bg-surface-subtle px-1">.env.local</code>
            </p>
          ) : null}
        </div>
      </div>
    </main>
  );
}

function FigmaGlyph() {
  return (
    <svg width="14" height="20" viewBox="0 0 38 57" aria-hidden>
      <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" />
      <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z" />
      <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" />
      <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" />
      <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" />
    </svg>
  );
}
