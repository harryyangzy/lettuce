import { ProjectPreview } from "@/components/ProjectPreview";
import type { PinnedProject } from "@/lib/types";

export function ProjectCard({ project }: { project: PinnedProject }) {
  return <ProjectPreview project={project} />;
}
