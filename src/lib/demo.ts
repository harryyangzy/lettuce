import type { Achievement, ActivityEvent, PinnedProject, User } from "./types";

export const DEMO_USER: User = {
  id: "demo",
  handle: "harryyang",
  name: "Harry Yang",
  avatarUrl: "",
  bio: "Hey my name is Harry! I love doing this here adn there.",
  website: "harryyang.ca",
};

export const DEMO_PROJECTS: PinnedProject[] = [
  {
    id: "p1",
    userId: "demo",
    name: "lettuce — brand",
    subtitle: "Identity & design system",
    fileKey: "b4sRoChYnosplppfbPSsj3",
    nodeId: "35:2",
    thumbnailUrl: "/previews/brand.png",
  },
  {
    id: "p2",
    userId: "demo",
    name: "Timedash Widgets",
    subtitle: "iOS home screen concepts",
    fileKey: "b4sRoChYnosplppfbPSsj3",
    nodeId: "23:5",
    thumbnailUrl: "/previews/timedash.png",
  },
  {
    id: "p3",
    userId: "demo",
    name: "ASCII Plugin",
    subtitle: "Figma plugin explorations",
    fileKey: "b4sRoChYnosplppfbPSsj3",
    thumbnailUrl: "/previews/ascii.png",
  },
  {
    id: "p4",
    userId: "demo",
    name: "A Designer's Life",
    subtitle: "Editorial layout study",
    fileKey: "b4sRoChYnosplppfbPSsj3",
    thumbnailUrl: "/previews/editorial.png",
  },
];

const FILE_POOL = [
  { fileKey: "b4sRoChYnosplppfbPSsj3", fileName: "lettuce — brand" },
  { fileKey: "demoTimedash0001", fileName: "Timedash Widgets" },
  { fileKey: "demoAsciiPlugin01", fileName: "ASCII Plugin" },
];

// Deterministic pseudo-random so demo output is stable across renders.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** ~6 months of believable design activity for the demo profile. */
export function generateDemoActivity(
  userId = DEMO_USER.id,
  days = 182,
  today = new Date(),
): ActivityEvent[] {
  const rand = mulberry32(1337);
  const events: ActivityEvent[] = [];
  for (let i = days; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dow = d.getDay();
    const weekendDamp = dow === 0 || dow === 6 ? 0.35 : 1;
    // Roughly 78% of weekdays are active.
    if (rand() > 0.78 * weekendDamp) continue;
    const date = d.toISOString().slice(0, 10);
    const burst = rand() > 0.85 ? 2.4 : 1;
    const layers = Math.round((8 + rand() * 70) * burst * weekendDamp);
    const file = FILE_POOL[Math.floor(rand() * FILE_POOL.length)];
    events.push({ userId, date, layers, ...file });
  }
  return events;
}

export const DEMO_ACHIEVEMENTS: Achievement[] = [
  { id: "a1", label: "First layer", emoji: "🌱", unlocked: true },
  { id: "a2", label: "7-day streak", emoji: "🔥", unlocked: true },
  { id: "a3", label: "1k layers", emoji: "🥬", unlocked: true },
  { id: "a4", label: "Night owl", emoji: "🌙", unlocked: true },
  { id: "a5", label: "30-day streak", emoji: "🏆", unlocked: false },
  { id: "a6", label: "Pixel perfect", emoji: "💎", unlocked: false },
];
