// Scenes for the guided story. Every picture with a frame is drawn from the trace built in algorithm.js.
import { buildTrace } from './algorithm.js'

// Small authored forests for edge scenes. Each is checked against the solver before its beats are used.
const EDGE_CASES = {
  blocked: { input: [[2, 3, 0], [0, 0, 4], [7, 6, 5]], answer: -1, title: 'A tree behind a wall' },
  'no-trees': { input: [[1, 1], [1, 1]], answer: 0, title: 'Nothing to cut' },
  'start-on-tree': { input: [[2]], answer: 0, title: 'Standing on the only tree' },
}

const TEXT = {
  goal: [
    'The grid is a forest. A zero is a wall, a one is open ground, and any bigger number is a tree of that height.',
    'A walker starts in the top-left corner and must cut every tree, always the shortest remaining one first, moving one cell up, down, left or right at a time.',
    'The answer is the total number of moves, or -1 if some tree can never be reached.',
  ],
  intuition: [
    'Reason first: the cutting order is not a choice. Sorting the trees by height fixes it completely.',
    'So the whole trip breaks into separate legs: from where the walker stands to the next tree in that order.',
    'Each leg should be as short as possible, and on a grid where every move costs one, breadth-first search finds the shortest walk.',
    'A cut tree becomes open ground, and walls never change, so one leg never affects another. The best total is just the sum of the best legs.',
  ],
}

function classify(id = '') {
  const s = id.toLowerCase()
  if (s.includes('edge')) {
    if (/block|unreach|wall|fail/.test(s)) return 'edge:blocked'
    if (/no-tree|empty|none|zero/.test(s)) return 'edge:no-trees'
    if (/single|one|start|corner/.test(s)) return 'edge:start-on-tree'
  }
  if (/intuition|why|reason|idea|insight/.test(s)) return 'intuition'
  if (/block|unreach|fail|impossible/.test(s)) return 'blocked'
  if (/done|result|answer|total|final|finish/.test(s)) return 'done'
  if (/bfs|leg|walk|search|path|loop|cut|build|step/.test(s)) return 'leg'
  if (/goal|problem|input|output|statement/.test(s)) return 'goal'
  if (/sort|order|start|setup|init/.test(s)) return 'start'
  return 'all'
}

const at = ([r, c]) => `(${r}, ${c})`

// Narration for one frame, built from that frame's own fields.
function narrate(frame) {
  if (frame.phase === 'start') {
    const list = (frame.trees ?? []).map(t => t.h).join(', ')
    return frame.trees?.length
      ? `Collect every tree and sort by height: ${list}. That is the cutting order. The walker begins at ${at(frame.at)} with 0 steps.`
      : 'There are no trees in this forest, so there is nothing to walk to.'
  }
  if (frame.phase === 'leg') {
    const n = frame.legIndex + 1
    const explored = frame.visited.length
    const stay = frame.steps === 0 ? ' The walker is already standing on it, so this leg costs nothing.' : ''
    return `Leg ${n} of ${frame.treeCount}: breadth-first search from ${at(frame.from)} spreads out ring by ring and reaches tree ${frame.tree.h} at ${at(frame.at)} after ${frame.steps} step(s), exploring ${explored} cell(s) on the way.${stay} Add ${frame.steps}, so the total is now ${frame.total}. The walker now stands where that tree was.`
  }
  if (frame.phase === 'blocked') {
    return `Leg ${frame.legIndex + 1}: the search from ${at(frame.from)} runs out of cells after exploring ${frame.visited.length} of them without touching tree ${frame.tree.h} at ${at(frame.target)}. Walls cut it off, so no order of moves can reach it, and the answer is -1.`
  }
  if (frame.phase === 'done') {
    return frame.result === -1
      ? 'The loop ended early at an unreachable tree, so the answer is -1.'
      : `Every tree has been cut. Adding all the legs gives ${frame.result} step(s) in total.`
  }
  return frame.message
}

const beat = (title, frame, extra) => ({ title, narration: narrate(frame), frame, ...extra })

// Pure beat list. Frame beats come from the run's trace; edge scenes build their own trace from a fixed forest.
export function getLearningSteps({ scene, run }) {
  const title = scene?.title ?? scene?.id ?? 'Scene'
  const kindTitle = k => scene?.title ?? EDGE_CASES[k]?.title ?? title
  const kind = classify(scene?.id)
  if (TEXT[kind]) {
    const start = run?.frames?.find(f => f.phase === 'start')
    return [{ title, narration: TEXT[kind].join(' '), frame: kind === 'goal' && start ? start : null }]
  }
  if (kind.startsWith('edge:')) {
    const edge = EDGE_CASES[kind.slice(5)]
    const trace = buildTrace(edge.input)
    if (trace.result !== edge.answer) throw new Error(`Edge scene ${kind} expects ${edge.answer}, solver gives ${trace.result}`)
    return trace.frames.map(frame => beat(kindTitle(kind.slice(5)), frame, { run: trace }))
  }
  const frames = run?.frames ?? []
  if (!frames.length) return []
  if (kind === 'start') return frames.filter(f => f.phase === 'start').map(f => beat(title, f))
  if (kind === 'leg') {
    const legs = frames.filter(f => f.phase === 'leg' || f.phase === 'blocked')
    if (!legs.length) return [{ title, narration: 'This forest has no trees, so no leg is walked.', frame: frames[0] }]
    return legs.map(f => beat(title, f))
  }
  if (kind === 'blocked') {
    const hit = frames.find(f => f.phase === 'blocked')
    if (!hit) return [{ title, narration: 'Every tree in this forest is reachable, so the walk never gets stuck.', frame: frames[frames.length - 1] }]
    return [beat(title, hit)]
  }
  if (kind === 'done') return frames.filter(f => f.phase === 'done').map(f => beat(title, f))
  return frames.map(f => beat(title, f))
}

const COLORS = {
  wall: 'var(--text-dim)',
  open: 'var(--surface2)',
  visited: 'color-mix(in srgb, var(--accent, #15803d) 18%, var(--surface2))',
  path: 'color-mix(in srgb, var(--success, #15803d) 45%, var(--surface2))',
}

// Forest grid: walls dark, explored cells tinted, the shortest leg highlighted, walker and target outlined.
function Forest({ forest, frame }) {
  const key = ([r, c]) => `${r},${c}`
  const visited = new Set((frame?.visited ?? []).map(key))
  const path = new Set((frame?.path ?? []).map(key))
  const cut = new Set()
  if (frame?.trees === undefined && frame?.legIndex !== undefined) {
    // Trees cut on earlier legs are open ground now.
    const order = []
    forest.forEach((row, r) => row.forEach((h, c) => { if (h > 1) order.push({ h, r, c }) }))
    order.sort((a, b) => a.h - b.h)
    const done = frame.phase === 'leg' ? frame.legIndex + 1 : frame.legIndex
    order.slice(0, done).forEach(t => cut.add(key([t.r, t.c])))
  } else if (frame?.phase === 'done' && frame.result !== -1) {
    forest.forEach((row, r) => row.forEach((h, c) => { if (h > 1) cut.add(key([r, c])) }))
  }
  const walker = frame?.at ? key(frame.at) : null
  const target = frame?.target ? key(frame.target) : null
  const from = frame?.from ? key(frame.from) : null
  return <table role="img" aria-label="Forest grid" style={{ borderCollapse: 'separate', borderSpacing: 3, margin: '0 auto' }}>
    <tbody>
      {forest.map((row, r) => <tr key={r}>
        {row.map((h, c) => {
          const k = key([r, c])
          const bg = h === 0 ? COLORS.wall : path.has(k) ? COLORS.path : visited.has(k) ? COLORS.visited : COLORS.open
          const outline = k === walker ? '3px solid var(--accent, #15803d)' : k === target ? '3px dashed var(--danger, #b91c1c)' : k === from ? '2px dotted var(--text)' : '1px solid var(--border)'
          const label = h === 0 ? '' : cut.has(k) ? '✂' : h === 1 ? '·' : h
          return <td key={c} title={`(${r}, ${c})`} style={{ width: 34, height: 34, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, background: bg, border: outline, color: 'var(--text)' }}>{label}</td>
        })}
      </tr>)}
    </tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!beat) return <p>Enter a valid forest to see this scene.</p>
  const frame = beat.frame
  if (!frame || !run) return <p role="status">{beat.narration ?? scene?.title}</p>
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <Forest forest={run.input} frame={frame} />
    <p style={{ fontSize: 12, color: 'var(--text-dim)', margin: 0 }}>Solid outline: walker · dashed: target tree · dotted: where this leg began · green: shortest leg · tint: cells the search explored · ✂: already cut</p>
    {frame.phase === 'start' && frame.trees?.length > 0 && <p aria-label="Cutting order">Order: {frame.trees.map(t => t.h).join(' → ')}</p>}
    <output aria-label="Total steps">{frame.phase === 'blocked' || frame.result === -1 ? 'Unreachable tree: answer -1' : `Steps so far: ${frame.total}`}</output>
    <p role="status">{beat.narration}</p>
  </div>
}
