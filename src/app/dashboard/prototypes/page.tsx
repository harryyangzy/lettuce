import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/DashboardShell";
import {
  DEMO_ACHIEVEMENTS,
  DEMO_PROJECTS,
  DEMO_USER,
  generateDemoActivity,
} from "@/lib/demo";
import { enrichProjectsWithThumbnails } from "@/lib/projects";
import { getSession } from "@/lib/session";
import { getActivity, getProjects, getUser } from "@/lib/store";
import {
  buildHeatmap,
  currentStreak,
  layersThisMonth,
  longestStreak,
  totalLayers,
} from "@/lib/streak";
import type { Achievement, PinnedProject, User } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function PrototypesPage() {
  const session = getSession();
  if (!session) redirect("/login");

  const isDemo = Boolean(session.demo);

  const storedUser = await getUser(session.handle);
  const user: User =
    storedUser ??
    (isDemo
      ? DEMO_USER
      : {
          id: session.userId,
          handle: session.handle,
          name: session.name,
          avatarUrl: session.avatarUrl,
        });

  let projects: PinnedProject[] = await getProjects(user.id);
  let activity = await getActivity(user.id);
  let achievements: Achievement[] = [];

  if (isDemo) {
    if (projects.length === 0) projects = DEMO_PROJECTS;
    if (activity.length === 0) activity = generateDemoActivity(user.id);
    achievements = DEMO_ACHIEVEMENTS;
  }

  projects = await enrichProjectsWithThumbnails(projects, session.figmaToken);

  const { weeks, monthLabels } = buildHeatmap(activity);
  const stats = {
    streak: currentStreak(activity),
    longest: longestStreak(activity),
    month: layersThisMonth(activity),
    total: totalLayers(activity),
  };

  return (
    <DashboardShell
      user={user}
      projects={projects}
      achievements={achievements}
      weeks={weeks}
      monthLabels={monthLabels}
      stats={stats}
      isDemo={isDemo}
      activeTab="prototypes"
    />
  );
}
