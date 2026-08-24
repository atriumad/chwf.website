/**
 * MapLibre v6 ships as ESM and derives its Web Worker URL from `import.meta.url`,
 * resolving `./maplibre-gl-worker.mjs` next to the main module. Bundlers that
 * rename and relocate chunks — Turbopack included — break that assumption: the
 * worker 404s, tiles never get parsed, and the map silently renders nothing.
 *
 * Copying the worker (and the shared chunk it imports) into /public lets us point
 * `setWorkerUrl()` at a stable path. Regenerated on install and before every build
 * so the vendored copy can never drift from the installed version.
 */
import { copyFile, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const dist = dirname(require.resolve('maplibre-gl/dist/maplibre-gl.css'))
const out = join(process.cwd(), 'public', 'maplibre')

await mkdir(out, { recursive: true })

for (const file of ['maplibre-gl-worker.mjs', 'maplibre-gl-shared.mjs']) {
  await copyFile(join(dist, file), join(out, file))
}

console.log(`[maplibre] worker assets copied to public/maplibre`)
