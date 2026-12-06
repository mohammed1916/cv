// Problem 743 as a story spec: the code, Python text, frames and scene text all come from story.js.
// Frames keep the workspace shape (phase, activeLine, message) plus the state the scene draws.
import { story743 } from './story.js'

export const phases = Object.entries(story743.kinds).map(([id, kind]) => ({ id, label: kind.title, description: kind.why }))

// Official constraints (checked against the local statement record):
// 1 <= k <= n <= 100, 1 <= u, v <= n, u != v, 0 <= w <= 100, and each (u, v) pair appears once.
// Boundary case kept on purpose: an empty edge list is accepted for n = 1.
// Visual limit: each step stores a full snapshot, so the trace covers at most 200 edges.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with n, k and times.')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Enter a JSON object with n, k and times.')
  const { n, k, times } = value
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('n must be an integer from 1 to 100.')
  if (!Number.isInteger(k) || k < 1 || k > n) throw new Error(`k must be an integer from 1 to ${n}.`)
  if (!Array.isArray(times)) throw new Error('times must be an array of [u, v, w] edges.')
  if (times.length > 200) throw new Error('Visual limit: the step trace covers at most 200 edges.')
  const seen = new Set()
  times.forEach((edge, index) => {
    if (!Array.isArray(edge) || edge.length !== 3 || !edge.every(item => Number.isInteger(item))) {
      throw new Error(`Edge ${index} must be [u, v, w] with integer values.`)
    }
    const [u, v, w] = edge
    if (u < 1 || u > n || v < 1 || v > n) throw new Error(`Edge ${index} endpoints must be from 1 to ${n}.`)
    if (u === v) throw new Error(`Edge ${index} must join two different nodes.`)
    if (w < 0 || w > 100) throw new Error(`Edge ${index} weight must be from 0 to 100.`)
    const key = `${u},${v}`
    if (seen.has(key)) throw new Error(`The edge ${u}→${v} appears more than once.`)
    seen.add(key)
  })
  return { n, k, times: times.map(([u, v, w]) => [u, v, w]) }
}

// The two values each comparison in the trace checks, with the verdict the code takes from it.
const shown = value => (value === Infinity ? '∞' : String(value))
function compareFor(frame) {
  const at = frame.at ?? frame
  if (frame.kind === 'stale') return { left: { label: 'Heap entry', value: at.d }, right: { label: `Best time at ${at.u}`, value: shown(frame.dist[at.u]) }, op: '>', verdict: 'Out of date, so we drop it.' }
  if (frame.kind === 'keep') return { left: { label: `Route via ${at.u}`, value: at.d + at.w }, right: { label: `Time at ${at.v}`, value: shown(frame.dist[at.v]) }, op: '>=', verdict: `Not faster, so node ${at.v} keeps its time.` }
  if (frame.kind === 'relax') return { left: { label: `Route via ${at.u}`, value: at.d + at.w }, right: { label: `Old time at ${at.v}`, value: shown(at.old) }, op: '<', verdict: `Faster, so node ${at.v} takes it.` }
  return null
}

export function buildTrace(input) {
  const run = story743.build(input)
  const frames = run.frames.map((frame, index) => {
    const { dist, heap, settled } = frame
    const at = frame.at ?? frame
    const node = at.u ?? null
    const edge = at.v !== undefined ? [at.u, at.v, at.w] : null
    const message = story743.tutorial({ run, step: frame }).spoken.impact ?? ''
    return {
      phase: frame.phase, activeLine: frame.activeLine, message, kind: frame.kind,
      why: story743.kinds[frame.kind]?.why,
      compare: compareFor(frame),
      node, edge, candidate: at.d !== undefined && at.w !== undefined ? at.d + at.w : null,
      old: at.old === undefined ? undefined : (at.old === Infinity ? null : at.old),
      dist: dist.slice(1).map(value => (value === Infinity ? null : value)),
      heap: heap.map(([d, u]) => [d, u]),
      settled: [...settled],
      index,
      // Additive: the story kit spreads the operation fields (d, u, v, w, old) onto the frame itself,
      // so this reads them from there for the guided learning scenes.
      focus: {
        d: frame.d ?? null, u: frame.u ?? null, v: frame.v ?? null, w: frame.w ?? null,
        old: frame.old === undefined ? undefined : (frame.old === Infinity ? null : frame.old),
      },
    }
  })
  return { input, result: run.result, frames }
}

// Pseudocode and Python come from the story spec, so highlighted lines always match the trace.
export const code = story743.code
export const python = story743.python
export const pythonLineMap = Object.fromEntries(Object.values(story743.kinds).map(kind => [kind.activeLine, kind.pythonLine]))
