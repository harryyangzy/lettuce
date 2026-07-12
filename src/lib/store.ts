import { promises as fs } from "fs";
import path from "path";
import type {
  ActivityEvent,
  Database,
  PinnedProject,
  User,
} from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

const EMPTY: Database = {
  users: [],
  projects: [],
  activity: [],
  achievements: {},
};

async function ensureFile(): Promise<void> {
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(EMPTY, null, 2));
  }
}

export async function readDb(): Promise<Database> {
  await ensureFile();
  const raw = await fs.readFile(DB_PATH, "utf-8");
  try {
    return { ...EMPTY, ...(JSON.parse(raw) as Database) };
  } catch {
    return { ...EMPTY };
  }
}

export async function writeDb(db: Database): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

export async function getUser(handle: string): Promise<User | undefined> {
  const db = await readDb();
  return db.users.find((u) => u.handle === handle);
}

export async function upsertUser(user: User): Promise<User> {
  const db = await readDb();
  const idx = db.users.findIndex((u) => u.id === user.id);
  if (idx >= 0) db.users[idx] = { ...db.users[idx], ...user };
  else db.users.push(user);
  await writeDb(db);
  return user;
}

export async function getProjects(userId: string): Promise<PinnedProject[]> {
  const db = await readDb();
  return db.projects.filter((p) => p.userId === userId);
}

export async function addProject(project: PinnedProject): Promise<void> {
  const db = await readDb();
  db.projects.push(project);
  await writeDb(db);
}

export async function getActivity(userId: string): Promise<ActivityEvent[]> {
  const db = await readDb();
  return db.activity.filter((a) => a.userId === userId);
}

/**
 * Records design activity. Merges into the existing (user, date, file) row so
 * the plugin can report incrementally as layers are created.
 */
export async function recordActivity(event: ActivityEvent): Promise<void> {
  const db = await readDb();
  const existing = db.activity.find(
    (a) =>
      a.userId === event.userId &&
      a.date === event.date &&
      a.fileKey === event.fileKey,
  );
  if (existing) {
    existing.layers += event.layers;
    existing.fileName = event.fileName || existing.fileName;
  } else {
    db.activity.push(event);
  }
  await writeDb(db);
}
