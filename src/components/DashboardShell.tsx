import Link from "next/link";
import Image from "next/image";
import { ContributionGraph } from "@/components/ContributionGraph";
import { PluginSetup } from "@/components/PluginSetup";
import { ProfileTabs, SiteHeader } from "@/components/SiteHeader";
import { ProjectCard } from "@/components/ProjectCard";
import type { Achievement, PinnedProject, User } from "@/lib/types";
import type { DayCell } from "@/lib/streak";

export function DashboardShell({
  user,
  projects,
  achievements,
  weeks,
  monthLabels,
  stats,
  isDemo,
  activeTab,
}: {
  user: User;
  projects: PinnedProject[];
  achievements: Achievement[];
  weeks: DayCell[][];
  monthLabels: { col: number; label: string }[];
  stats: { streak: number; longest: number; month: number; total: number };
  isDemo: boolean;
  activeTab: "overview" | "prototypes";
}) {
  const displayProjects =
    activeTab === "prototypes"
      ? projects.filter((p) => p.nodeId)
      : projects;

  return (
    <main className="min-h-screen bg-surface-subtle">
      <SiteHeader
        right={
          <>
            {isDemo ? (
              <span className="rounded border border-border px-2 py-0.5 text-xs text-text-muted">
                demo
              </span>
            ) : null}
            <Link
              href="/api/auth/logout"
              className="text-text-muted hover:text-text hover:underline"
            >
              Sign out
            </Link>
          </>
        }
      />

      <div className="mx-auto max-w-[1280px] px-4 py-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[296px_1fr]">
          <aside>
            <div className="overflow-hidden rounded-lg border border-border bg-surface">
              <div className="aspect-square w-full bg-surface-subtle">
                {user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Image
                      src="/brand/logo-mark.svg"
                      alt=""
                      width={80}
                      height={80}
                    />
                  </div>
                )}
              </div>
            </div>

            <h1 className="mt-4 text-xl font-semibold text-text">{user.name}</h1>
            {user.website ? (
              <a
                href={`https://${user.website.replace(/^https?:\/\//, "")}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-green hover:underline"
              >
                {user.website}
              </a>
            ) : (
              <p className="text-sm text-text-muted">@{user.handle}</p>
            )}
            {user.bio ? (
              <p className="mt-3 text-sm text-text-muted">{user.bio}</p>
            ) : null}

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-text-muted">Streak</dt>
                <dd className="font-medium text-text">{stats.streak}d</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-text-muted">Longest</dt>
                <dd className="font-medium text-text">{stats.longest}d</dd>
              </div>
            </dl>

            <h2 className="mt-6 text-sm font-semibold text-text">Achievements</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {achievements.length === 0 ? (
                <p className="text-xs text-text-muted">—</p>
              ) : (
                achievements.map((a) => (
                  <span
                    key={a.id}
                    title={a.label}
                    className={`flex h-8 w-8 items-center justify-center rounded border text-sm ${
                      a.unlocked
                        ? "border-border bg-surface"
                        : "border-border bg-surface-subtle opacity-40"
                    }`}
                  >
                    {a.emoji}
                  </span>
                ))
              )}
            </div>

            <div className="mt-6">
              <PluginSetup />
            </div>
          </aside>

          <section className="min-w-0">
            <ProfileTabs active={activeTab} />

            <div className="mt-4 flex items-baseline justify-between">
              <h2 className="text-base font-semibold text-text">
                {activeTab === "prototypes" ? "Prototypes" : "Pinned projects"}
              </h2>
              <span className="text-sm text-text-muted">
                {displayProjects.length}
              </span>
            </div>

            {displayProjects.length === 0 ? (
              <div className="mt-3 rounded-lg border border-dashed border-border bg-surface p-8 text-center text-sm text-text-muted">
                {activeTab === "prototypes"
                  ? "No frames pinned."
                  : "No projects pinned."}
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {displayProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}

            {activeTab === "overview" ? (
              <div className="mt-6 rounded-lg border border-border bg-surface p-4">
                <h2 className="text-sm text-text">
                  <span className="font-semibold text-green">
                    {stats.month.toLocaleString()}
                  </span>{" "}
                  layers this month
                  <span className="ml-2 text-text-muted">
                    · {stats.total.toLocaleString()} total
                  </span>
                </h2>
                <div className="mt-4">
                  <ContributionGraph weeks={weeks} monthLabels={monthLabels} />
                </div>
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}
