# sound-extract

Extract audio from video files directly in the browser. The source video stays local to the browser and is encoded to MP3 in a Web Worker.

## Install and start locally

```bash
pnpm install
pnpm dev
```

Cloudflare's current `cf` CLI requires Node.js 22.19.0 or newer.

## Build and deploy with Cloudflare `cf`

This project uses the Cloudflare Vite plugin and the assets-only Worker mode. The deployment entry point is the local, lockfile-pinned CLI.

```bash
pnpm build
pnpm deploy
```

`pnpm deploy` runs `cf deploy`, which builds the project and uploads the generated Cloudflare Build Output. To validate the build without uploading it, run `pnpm deploy:dry-run`.

For non-interactive deployments, provide an API token and account ID in the environment. The token should have only the permissions required to deploy Workers.

```bash
export CLOUDFLARE_API_TOKEN="..."
export CLOUDFLARE_ACCOUNT_ID="..."
pnpm deploy
```

Interactive local authentication remains available through `pnpm exec cf auth login`. The project no longer depends on Vercel configuration. SPA fallback routing and the cross-origin isolation headers required by the browser worker are configured in `cloudflare.config.ts` and `public/_headers`.
