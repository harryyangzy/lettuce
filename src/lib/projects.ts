import { getNodeThumbnail } from "./figma";
import type { PinnedProject } from "./types";

export async function enrichProjectsWithThumbnails(
  projects: PinnedProject[],
  token?: string,
): Promise<PinnedProject[]> {
  if (!token) return projects;

  return Promise.all(
    projects.map(async (project) => {
      if (project.thumbnailUrl) return project;
      const thumbnailUrl = await getNodeThumbnail(
        token,
        project.fileKey,
        project.nodeId,
      );
      return thumbnailUrl ? { ...project, thumbnailUrl } : project;
    }),
  );
}
