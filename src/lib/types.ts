export interface User {
  id: string;
  handle: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  website?: string;
  figmaId?: string;
}

export interface PinnedProject {
  id: string;
  userId: string;
  name: string;
  subtitle?: string;
  /** Figma file key, used to build the embed + deep link */
  fileKey: string;
  /** Optional node id to focus the embed on a specific frame */
  nodeId?: string;
  thumbnailUrl?: string;
}

/**
 * One row per (user, day, file). `layers` is a running count of layers
 * created that day in that file. This is what powers the streak + heatmap.
 */
export interface ActivityEvent {
  userId: string;
  /** ISO date, YYYY-MM-DD (local) */
  date: string;
  fileKey: string;
  fileName: string;
  layers: number;
}

export interface Achievement {
  id: string;
  label: string;
  emoji: string;
  unlocked: boolean;
}

export interface Database {
  users: User[];
  projects: PinnedProject[];
  activity: ActivityEvent[];
  achievements: Record<string, Achievement[]>;
}
