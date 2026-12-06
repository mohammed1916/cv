// Guided-story scenes for Employee Importance. Every picture is drawn from a frame of buildTrace,
// so the highlighted employee, the reporting chain and the running total match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are adding up' },
  { id: 'intuition-subtree', title: 'Only the chosen subtree counts' },
  { id: 'build-start', title: 'Index employees, then start' },
  { id: 'build-visit', title: 'Visit an employee and add their importance' },
  { id: 'done', title: 'Return the total' },
  { id: 'edge-negative', title: 'Negative importance still counts' },
  { id: 'edge-leaf', title: 'Starting at someone with no reports' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Each employee has an importance number and a list of people who report directly to them. Starting from one chosen employee, we want the sum of that person plus everyone below them in the reporting chain, however deep.',
  'intuition-subtree': 'Reason first: anyone below the chosen employee is reached by following direct-report links downward, and nobody else is. Reporting lines form a tree, so a depth-first walk from the chosen employee touches every person in that subtree exactly once, and adding as we go gives the answer.',
}

// Authored edge inputs (not from the problem statement). Each expected total is checked against the solver.
const EDGE_CASES = {
  'edge-negative': { input: { employees: [[7, 4, [8, 9]], [8, -6, []], [9, 1, []]], id: 7 }, answer: -1 },
  'edge-leaf': { input: { employees: [[3, 10, [4]], [4, 2, []]], id: 4 }, answer: 2 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration for one visit frame, built only from fields the trace records.
function visitNarration(frame) {
  const parts = []
  if (frame.parent === null) parts.push(`Employee ${frame.id} is the one we were asked about, so the walk counts them first.`)
  else parts.push(`Employee ${frame.id} reports directly to ${frame.parent}, so they belong to the subtree (chain: ${frame.path.join(' → ')}).`)
  parts.push(`Their importance is ${frame.importance}, so the total moves from ${frame.before} to ${frame.total}.`)
  if (frame.subs.length) parts.push(`Next the walk descends into their direct reports: ${frame.subs.join(', ')}.`)
  else parts.push('They have no direct reports, so the walk returns to the previous employee and continues with the next unvisited report.')
  return parts.join(' ')
}

function startNarration(frame) {
  return `First every employee is stored in a map keyed by id, so looking up a person and their reports takes constant time. The total starts at 0 and the walk begins at employee ${frame.id}.`
}

function doneNarration(frame) {
  return `All ${frame.counted.length} employee(s) in the subtree have been counted once each, so the running total ${frame.result} is returned as the answer.`
}

function walkBeats(frames, title) {
  return frames.map(frame => ({
    title,
    narration: frame.phase === 'start' ? startNarration(frame) : frame.phase === 'visit' ? visitNarration(frame) : doneNarration(frame),
    frame,
  }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return walkBeats(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'build-start') return walkBeats(frames.filter(f => f.phase === 'start'), title)
  if (id === 'build-visit') return walkBeats(frames.filter(f => f.phase === 'visit'), title)
  if (id === 'done') return walkBeats(frames.filter(f => f.phase === 'done'), title)
  // Unknown scene id: show the whole walk so the scene is never empty.
  return walkBeats(frames, title)
}

// Lay the reporting tree out top-down from the chosen employee, using the run's input.
function layoutTree(employees, rootId) {
  const byId = new Map(employees.map(([eid, importance, subs]) => [eid, { importance, subs }]))
  const positions = new Map()
  const edges = []
  let column = 0
  const place = (eid, depth) => {
    const { subs } = byId.get(eid)
    const xs = subs.map(sub => { edges.push([eid, sub]); return place(sub, depth + 1) })
    const x = xs.length ? (xs[0] + xs[xs.length - 1]) / 2 : column++
    positions.set(eid, { x, depth })
    return x
  }
  place(rootId, 0)
  return { byId, positions, edges }
}

function TreePicture({ input, frame }) {
  const { byId, positions, edges } = layoutTree(input.employees, input.id)
  const countedIds = new Set((frame?.counted ?? []).map(c => c.id))
  const onPath = new Set(frame?.path ?? [])
  const gapX = 70
  const gapY = 70
  const pos = eid => ({ x: 40 + positions.get(eid).x * gapX, y: 36 + positions.get(eid).depth * gapY })
  const all = [...positions.keys()]
  const width = Math.max(...all.map(e => pos(e).x)) + 40
  const height = Math.max(...all.map(e => pos(e).y)) + 40
  return <svg role="img" aria-label="Reporting tree below the chosen employee" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {edges.map(([a, b]) => {
      const p = pos(a)
      const q = pos(b)
      const hot = onPath.has(a) && onPath.has(b)
      return <line key={`${a}-${b}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={hot ? 'var(--primary, #6d28d9)' : 'currentColor'} strokeWidth={hot ? 3 : 1.5} opacity={hot ? 1 : 0.45} />
    })}
    {all.map(eid => {
      const p = pos(eid)
      const active = frame?.id === eid
      const counted = countedIds.has(eid)
      const fill = active ? 'var(--primary, #6d28d9)' : counted ? '#2e7d32' : 'var(--surface, #fff)'
      const text = active || counted ? '#fff' : 'currentColor'
      return <g key={eid}>
        <circle cx={p.x} cy={p.y} r="20" fill={fill} stroke="currentColor" strokeWidth="1.5" />
        <text x={p.x} y={p.y - 2} textAnchor="middle" fontSize="11" fill={text}>#{eid}</text>
        <text x={p.x} y={p.y + 11} textAnchor="middle" fontSize="10" fill={text}>{byId.get(eid).importance}</text>
      </g>
    })}
  </svg>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame?.message}</strong></p>
    <TreePicture input={input} frame={frame} />
    {frame && <p>Counted so far: {frame.counted.length ? frame.counted.map(c => `#${c.id} (${c.importance})`).join(' + ') : 'nobody'} = <output>{frame.total}</output></p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
  </>
}
