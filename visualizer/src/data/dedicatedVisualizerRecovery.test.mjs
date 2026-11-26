import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Each recovered route must still resolve to a real visualizer that renders through the shared
// AlgorithmWorkspace shell. A route may be migrated to its own folder; it must not point at a deleted file.
const here = dirname(fileURLToPath(import.meta.url));
const problemsDir = resolve(here, '../problems');
const selected = JSON.parse(readFileSync(new URL('./dedicatedVisualizerRecovery.json', import.meta.url)));

for (const { number, module } of selected) {
  test(`selected route ${number} resolves to a live workspace visualizer`, () => {
    const entryPath = resolve(problemsDir, `Problem${number}/index.jsx`)
    assert.ok(existsSync(entryPath), `Problem${number}/index.jsx must exist`)
    const entry = readFileSync(entryPath, 'utf8')
    const reexport = entry.match(/export\s*\{\s*default\s*\}\s*from\s*["']\.\/([^"']+)["']/)
    const target = reexport ? resolve(problemsDir, `Problem${number}`, reexport[1].endsWith('.jsx') || reexport[1].endsWith('.js') ? reexport[1] : `${reexport[1]}.jsx`) : entryPath
    assert.ok(existsSync(target), `Problem${number} entry points at a missing file: ${reexport?.[1] ?? 'index.jsx'}`)
    const source = readFileSync(target, 'utf8')
    assert.ok(
      source.includes('AlgorithmWorkspace') || entry.includes('AlgorithmWorkspace'),
      `Problem${number} must render through AlgorithmWorkspace (recovered route: ${module})`,
    )
  })
}
