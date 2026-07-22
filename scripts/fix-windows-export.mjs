// Works around a Next.js 16 static-export bug on Windows.
//
// For each page, Next writes prefetch files named like
// `out/about/__next.about.__PAGE__.txt`. On Windows it builds that name from a
// backslash path, so the file lands at `out/about/__next.about/__PAGE__.txt`
// instead, the browser's request 404s, and clicking a link shows a blank page.
//
// This moves any such files to the name the browser asks for. On Linux/macOS
// (including the GitHub Actions deploy) there is nothing to move, so it is a
// no-op. Remove it once Next.js fixes the bug.

import { readdir, rename, rm, mkdir } from 'node:fs/promises'
import { join, relative, dirname } from 'node:path'

const OUT_DIR = 'out'

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])),
  )
  return files.flat()
}

const nestedDirs = new Set()
for (const file of await walk(OUT_DIR)) {
  const parts = relative(OUT_DIR, file).split(/[\\/]/)
  const nestedAt = parts.findIndex((p) => p.startsWith('__next.'))
  // Only files inside a `__next.*` directory need moving.
  if (nestedAt === -1 || nestedAt === parts.length - 1) continue

  const target = join(OUT_DIR, ...parts.slice(0, nestedAt), parts.slice(nestedAt).join('.'))
  await mkdir(dirname(target), { recursive: true })
  await rename(file, target)
  nestedDirs.add(join(OUT_DIR, ...parts.slice(0, nestedAt + 1)))
}

// The `__next.*` directories are empty now that their files have moved.
await Promise.all([...nestedDirs].map((d) => rm(d, { recursive: true, force: true })))
if (nestedDirs.size > 0) {
  console.log(`fix-windows-export: fixed prefetch files in ${nestedDirs.size} folder(s)`)
}
