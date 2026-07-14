"use client";

import { useEffect, useState } from "react";
import { embedUrl, figmaFileUrl } from "@/lib/figma";
import type { PinnedProject } from "@/lib/types";

export function ProjectPreview({ project }: { project: PinnedProject }) {
  const [showEmbed, setShowEmbed] = useState(!project.thumbnailUrl);
  const [embedFailed, setEmbedFailed] = useState(false);
  const fileLink = figmaFileUrl(project.fileKey, project.name, project.nodeId);

  useEffect(() => {
    if (!showEmbed) return;
    const timer = window.setTimeout(() => setEmbedFailed(true), 8000);
    return () => window.clearTimeout(timer);
  }, [showEmbed, project.id]);

  const useThumbnail =
    project.thumbnailUrl && (!showEmbed || embedFailed);

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
        {useThumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnailUrl}
            alt={project.name}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <iframe
            title={project.name}
            src={embedUrl(project.fileKey, project.nodeId)}
            className="h-full w-full border-0"
            loading="lazy"
            allowFullScreen
          />
        )}

        {embedFailed && !project.thumbnailUrl ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface-subtle p-4 text-center">
            <p className="text-xs text-text-muted">
              Enable link sharing on this file to preview.
            </p>
            <a
              href={fileLink}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-green hover:underline"
            >
              Open in Figma
            </a>
          </div>
        ) : null}

        {project.thumbnailUrl ? (
          <button
            type="button"
            onClick={() => {
              setEmbedFailed(false);
              setShowEmbed((v) => !v);
            }}
            className="absolute right-2 top-2 rounded border border-border bg-surface px-2 py-0.5 text-[10px] text-text-muted hover:text-text"
          >
            {showEmbed && !embedFailed ? "Snapshot" : "Live"}
          </button>
        ) : null}
      </div>
      <div className="flex items-start justify-between gap-3 border-t border-border p-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-text">
            {project.name}
          </h3>
          {project.subtitle ? (
            <p className="truncate text-xs text-text-muted">
              {project.subtitle}
            </p>
          ) : null}
        </div>
        <a
          href={fileLink}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-xs text-green hover:underline"
        >
          Open
        </a>
      </div>
    </div>
  );
}
