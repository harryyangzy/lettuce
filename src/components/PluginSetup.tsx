"use client";

import { useEffect, useState } from "react";

export function PluginSetup() {
  const [token, setToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/sync/token")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setToken(d.token))
      .catch(() => {});
  }, []);

  if (!token) return null;

  async function copy() {
    if (!token) return;
    await navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <h3 className="text-xs font-semibold text-text">Plugin sync token</h3>
      <p className="mt-1 text-xs text-text-muted">
        Paste in the lettuce Figma plugin.
      </p>
      <div className="mt-2 flex items-center gap-2">
        <code className="min-w-0 flex-1 truncate rounded border border-border bg-surface-subtle px-2 py-1.5 text-[11px]">
          {token}
        </code>
        <button
          type="button"
          onClick={copy}
          className="btn-secondary shrink-0 px-2 py-1 text-xs"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
