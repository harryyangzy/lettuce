import {
  DEMO_ACHIEVEMENTS,
  DEMO_PROJECTS,
  DEMO_USER,
  generateDemoActivity,
} from "../src/lib/demo";
import { writeDb } from "../src/lib/store";
import type { Database } from "../src/lib/types";

async function main() {
  const db: Database = {
    users: [DEMO_USER],
    projects: DEMO_PROJECTS,
    activity: generateDemoActivity(),
    achievements: { [DEMO_USER.id]: DEMO_ACHIEVEMENTS },
  };
  await writeDb(db);
  console.log(
    `Seeded demo data: ${db.activity.length} activity days for @${DEMO_USER.handle}.`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
