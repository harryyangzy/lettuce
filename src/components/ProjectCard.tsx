import { embedUrl } from "@/lib/figma";
import type { PinnedProject } from "@/lib/types";

export function ProjectCard({ project }: { project: PinnedProject }) {
  const fileLink = `https://www.figma.com/design/${project.fileKey}/${
    encodeURIComponent(project.name) || "file"
  }${project.nodeId ? `?node-id=${encodeURIComponent(project.nodeId)}` : ""}`;

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
        <iframe
          title={project.name}
          src={embedUrl(project.fileKey, project.nodeId)}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
        />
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
