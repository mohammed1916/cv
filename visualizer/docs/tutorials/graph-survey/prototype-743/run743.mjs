import { story743 } from './story743.mjs'
import { storyContract } from './storyKit.mjs'
const ROOT = '/Volumes/S/Development/a/competitive_programming_visualisations/visualizer/src'
const legacy = await import(ROOT + '/problems/Problem743/algorithm.js')
const { buildNarrationScript } = await import(ROOT + '/components/shared/tutorialNarration.js')
const presets = (await import(ROOT + '/config/examples/local--743.js')).default.map(p => ({ label: p.label, input: { n: p.n, k: p.k, times: p.times } }))
// seeded random graphs
let seed = 7; const rnd = m => (seed = (seed * 1103515245 + 12345) % 2 ** 31) % m
const random = Array.from({ length: 200 }, () => { const n = 1 + rnd(7), times = [], seen = new Set()
  for (let i = 0; i < rnd(14); i++) { const u = 1 + rnd(n), v = 1 + rnd(n); if (u !== v && !seen.has(`${u},${v}`)) { seen.add(`${u},${v}`); times.push([u, v, rnd(10)]) } }
  return { n, k: 1 + rnd(n), times } })
const oracle = input => legacy.buildTrace(input).result   // existing solver as the reference (Bellman-Ford would be independent)
const failures = storyContract(story743, { presets, random, oracle })
console.log('contract failures:', failures.length, failures.slice(0, 5))
const run = story743.build(presets[0].input)
const script = buildNarrationScript(run, story743.tutorial)
console.log('frames', run.frames.length, 'beats', script.length)
for (const b of script.slice(0, 9).concat(script.filter(b => b.kind === 'impact').slice(8, 12))) console.log(b.key.padEnd(9), b.text)
