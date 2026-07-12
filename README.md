# lettuce 🥬

**GitHub for Figma** — track your design streak, pin projects with live embeds, and sync layer activity automatically.

## Quick start

```bash
npm install
npm run seed          # optional: load demo profile data
npm run dev           # http://localhost:3000
```

Click **Explore the demo** on the landing page to see a full profile with streak heatmap and pinned Figma embeds.

## Figma OAuth (real accounts)

1. Create an app at [figma.com/developers/apps](https://www.figma.com/developers/apps)
2. Set redirect URI to `http://localhost:3000/api/auth/figma/callback`
3. Copy credentials into `.env.local`:

```env
APP_URL=http://localhost:3000
AUTH_SECRET=<openssl rand -base64 32>
FIGMA_CLIENT_ID=...
FIGMA_CLIENT_SECRET=...
```

## Figma plugin (layer sync)

The plugin watches for new layers in your file and posts them to your lettuce profile.

```bash
npm run plugin:build
```

Then in Figma:

1. **Plugins → Development → Import plugin from manifest…**
2. Select `figma-plugin/manifest.json`
3. Sign in to lettuce (or use demo), copy your **sync token** from the dashboard sidebar
4. Run the plugin, paste the token, and start designing

**Plugin actions:**
- **Auto-sync** — new layers are batched and sent every ~2.5s
- **Sync now** — manual flush
- **Pin this file** — adds the current file (and selected frame, if any) to pinned projects

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/activity` | POST | Record layers (`x-lettuce-token` header) |
| `/api/projects` | POST | Pin a file |
| `/api/sync/token` | GET | Get your sync token (authenticated) |

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- JSON file store (`data/db.json`) for MVP persistence
- Figma OAuth + REST API
- Figma plugin (Plugin API)

## Brand

Inspired by the [lettuce Figma file](https://www.figma.com/design/b4sRoChYnosplppfbPSsj3/fighub) — forest green palette, gradient spheres, and a GitHub-style contribution graph for layers.
