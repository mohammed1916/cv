// Shared graph story kit: recorder + spec->tutorial + spec->contract tests.
// A problem supplies a story spec; frames, line mapping, scene text and contract checks derive from it.
// Lines are resolved from code text, so a spec never hard-codes line numbers.
const lineOf = (lines, text, what) => {
  const i = lines.findIndex(l => l.includes(text))
  if (i < 0) throw new Error(`${what}: no line containing "${text}"`)
  return i + 1
}
import { equal } from '../adaptive/planner.js'
const freeze = v => structuredClone(v)
// Structural sharing: a top-level key unchanged since the previous frame reuses that frame's object.
function snapshotShared(state, previous) {
  const next = {}
  for (const key of Object.keys(state)) {
    next[key] = previous && Object.hasOwn(previous, key) && equal(previous[key], state[key]) ? previous[key] : freeze(state[key])
  }
  return next
}
// Oracle: every top-level state key that changed between frames must be declared in that frame's writes.
export function verifyTrace(story, run) {
  const keys = Object.keys(story.state(run.input))
  const failures = []
  run.frames.forEach((frame, i) => {
    if (i === 0) return
    const before = run.frames[i - 1], changed = keys.filter(key => !equal(before[key], frame[key]))
    for (const key of changed) if (!frame.writes.includes(key)) failures.push(`#${i} ${frame.kind}: ${key} changed but not declared in writes`)
  })
  return failures
}

export function defineStory(spec) {
  const js = spec.code, py = spec.python.split('\n')
  const kinds = Object.fromEntries(Object.entries(spec.kinds).map(([kind, k]) => [kind, {
    ...k, activeLine: lineOf(js, k.line, `${spec.id}.${kind}`), pythonLine: lineOf(py, k.py ?? k.line, `${spec.id}.${kind} (python)`),
  }]))
  // Recorder: the solver calls rec(kind, fields) exactly where the operation happens.
  function record(input, solve) {
    const frames = []
    const state = spec.state(input)
    const rec = (kind, fields = {}) => {
      const k = kinds[kind]
      if (!k) throw new Error(`${spec.id}: unknown kind ${kind}`)
      const writes = fields.writes ?? []
      if (writes.length > 1) throw new Error(`${spec.id}.${kind}: ${writes.length} writes in one frame`)
      frames.push({ kind, phase: k.phase ?? kind, activeLine: k.activeLine, pythonLine: k.pythonLine,
        reads: fields.reads ?? [], writes, transfer: fields.transfer ?? null, ...snapshotShared(state, frames.at(-1)), ...freeze(fields.at ?? {}) })
    }
    const result = solve(input, state, rec)
    return { input, result, frames }
  }
  // Tutorial adapter: title/reason from the spec, effect text from structured fields.
  function tutorial({ run, step }) {
    const k = kinds[step.kind]
    const ctx = { run, step, input: run.input, name: spec.name ?? (x => String(x)) }
    return { title: k.title, reason: k.why, reasonKey: step.kind, action: k.show(ctx),
      spoken: { impact: k.say ? k.say(ctx) : undefined }, focus: { reads: step.reads, writes: step.writes } }
  }
  return { ...spec, kinds, record, tutorial, build: input => record(input, spec.solve) }
}

// Generated contract: every spec gets the same assertions for free.
export function storyContract(story, { presets, random, oracle, maxFrames = 400 }) {
  const failures = [], seen = new Set()
  const check = (cond, msg) => { if (!cond) failures.push(msg) }
  const runs = [...presets.map(p => [p.label, p.input]), ...random.map((x, i) => [`random ${i}`, x])]
  for (const [label, input] of runs) {
    const run = story.build(input)
    if (oracle) check(JSON.stringify(run.result) === JSON.stringify(oracle(input)), `${label}: result ${run.result} vs oracle ${oracle(input)}`)
    check(run.frames.length <= maxFrames, `${label}: ${run.frames.length} frames`)
    for (const [i, step] of run.frames.entries()) {
      seen.add(step.kind)
      const scene = story.tutorial({ run, step })
      const spoken = scene.spoken.impact ?? ''
      check(!/[\[\]{}()=<>]|\w\[/.test(spoken), `${label} #${i} ${step.kind}: symbols in speech "${spoken}"`)
      check(scene.title && scene.reason && scene.action, `${label} #${i}: empty scene field`)
    }
  }
  for (const kind of Object.keys(story.kinds)) check(seen.has(kind), `kind "${kind}" never reached by any preset/random input`)
  return failures
}
