// Guided-story scenes for Employee Free Time. Every picture is drawn from a frame of buildTrace,
// so the sorted order, current interval, reach marker and recorded gaps match the solver.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-reach', title: 'Why one number, the reach, is enough' },
  { id: 'build-flatten', title: 'Pool every busy interval' },
  { id: 'build-sort', title: 'Line them up by start time' },
  { id: 'build-compare', title: 'Compare the next start with reach' },
  { id: 'build-gap', title: 'A start past reach opens a free gap' },
  { id: 'build-extend', title: 'Push reach to the latest end' },
  { id: 'done', title: 'Return the free gaps' },
  { id: 'edge-touching', title: 'Touching intervals leave no gap' },
  { id: 'edge-nested', title: 'A long interval hides shorter ones' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Each person has a list of busy stretches on a shared clock, already sorted and non-overlapping within that person. We want every stretch of positive length, strictly between the earliest and latest busy moments, when nobody at all is busy. Who owns a busy stretch does not matter: time is free only if no list covers it.',
  'intuition-reach': 'Reason first: once all busy stretches are sorted by start, walking left to right we only need to remember the latest end seen so far, called reach. Everything before reach is covered by some earlier stretch. If the next stretch starts after reach, the time between them is uncovered by anyone, so it is free. Otherwise it overlaps or touches the covered block, and reach simply moves to whichever end is later.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-touching': { input: [[[1, 4]], [[4, 6]], [[8, 9]]], answer: [[6, 8]] },
  'edge-nested': { input: [[[1, 12]], [[3, 5], [7, 9]], [[14, 15]]], answer: [[12, 14]] },
}

const PHASE_BY_SCENE = {
  'build-flatten': 'flatten',
  'build-sort': 'sort',
  'build-compare': 'compare',
  'build-gap': 'gap',
  'build-extend': 'extend',
  done: 'done',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`
const span = item => `[${item.start}, ${item.end}]`
const gapText = gaps => gaps.length ? gaps.map(([a, b]) => `[${a}, ${b}]`).join(', ') : 'none'

// Reach before this frame's interval was processed (the compare frame for the same index records it).
function reachBefore(frames, index) {
  const frame = frames[index]
  for (let i = index; i >= 0; i--) {
    if (frames[i].phase === 'compare' && frames[i].current === frame.current) return frames[i].reach
  }
  return null
}

// Narration for one frame, built only from fields the trace records.
function narrate(frame, frames, index) {
  const item = frame.current >= 0 ? frame.items[frame.current] : null
  switch (frame.phase) {
    case 'flatten': {
      const owners = new Set(frame.items.map(i => i.owner)).size
      return frame.items.length
        ? `All ${plural(frame.items.length, 'busy interval')} from ${owners === 1 ? '1 person' : `${owners} people`} with any busy time go into one pool. From here on, ownership is ignored.`
        : 'Nobody has any busy interval, so the pool is empty and there is nothing to sweep.'
    }
    case 'sort':
      return frame.items.length
        ? `Sorted by start (ties by end), the pool reads ${frame.items.map(span).join(', ')}. Now any free time can only appear between one interval and the next in this order.`
        : 'Sorting an empty pool changes nothing.'
    case 'compare':
      if (frame.reach === null) return `${span(item)} comes first, so there is no covered block yet to compare with.`
      return item.start > frame.reach
        ? `${span(item)} starts at ${item.start}, after reach ${frame.reach}. Nothing earlier covers ${frame.reach} to ${item.start}.`
        : `${span(item)} starts at ${item.start}, which is not after reach ${frame.reach}, so it joins the current covered block${item.start === frame.reach ? ' (it touches the block exactly)' : ''}.`
    case 'gap': {
      const [a, b] = frame.free[frame.free.length - 1]
      return `Record [${a}, ${b}] as free: everyone is idle there. Free gaps so far: ${gapText(frame.free)}.`
    }
    case 'extend': {
      const before = reachBefore(frames, index)
      if (before === null) return `Reach starts at ${frame.reach}, the end of the first interval.`
      return item.end > before
        ? `${span(item)} ends at ${item.end}, later than ${before}, so reach advances to ${frame.reach}.`
        : `${span(item)} ends at ${item.end}, not past ${before}, so it sits inside the covered block and reach stays ${frame.reach}.`
    }
    case 'done':
      return frame.items.length
        ? `Every interval has been swept; the last covered block ends at ${frame.reach}. Time after it, like time before the first start, is unbounded and not reported. Answer: ${gapText(frame.result)}.`
        : 'With no busy time at all there is no bounded gap to report, so the answer is empty.'
    default:
      return frame.message
  }
}

function toBeats(frames, keep, title) {
  const beats = []
  frames.forEach((frame, index) => {
    if (!keep(frame)) return
    beats.push({ title, narration: narrate(frame, frames, index), frame })
  })
  return beats
}

const sameGaps = (a, b) => JSON.stringify(a) === JSON.stringify(b)

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (!sameGaps(trace.result, answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return toBeats(trace.frames, () => true, title).map(beat => ({ ...beat, run: trace }))
  }
  if (!run?.input) return []
  const frames = run.frames ?? []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(frames, f => f.phase === phase, title)
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(frames, () => true, title)
}

const OWNER_COLORS = ['#0f766e', '#7c3aed', '#c2410c', '#2563eb']

// Timeline: one row per sorted interval, plus a free-gap row and a reach marker.
function TimelinePicture({ frame }) {
  const items = frame.items
  const times = items.flatMap(i => [i.start, i.end])
  const lo = times.length ? Math.min(...times) : 0
  const hi = times.length ? Math.max(...times) : 1
  const width = 420
  const pad = 24
  const rowH = 18
  const x = t => pad + ((t - lo) / Math.max(1, hi - lo)) * (width - 2 * pad)
  const rows = items.length + 1
  const height = rows * rowH + 30
  const freeY = items.length * rowH + 8
  return <svg role="img" aria-label="Sorted busy intervals, reach marker and free gaps on one time axis" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {items.map((item, i) => {
      const isCurrent = i === frame.current
      const swept = frame.current >= 0 ? i < frame.current : frame.phase === 'done'
      return <g key={i}>
        <rect x={x(item.start)} y={4 + i * rowH} width={Math.max(2, x(item.end) - x(item.start))} height={rowH - 6}
          fill={OWNER_COLORS[item.owner % OWNER_COLORS.length]} opacity={isCurrent ? 1 : swept ? 0.35 : 0.7}
          stroke={isCurrent ? '#f59e0b' : 'none'} strokeWidth={isCurrent ? 3 : 0} />
        <text x={x(item.end) + 4} y={4 + i * rowH + 10} fontSize="10" fill="#334155">{`E${item.owner} ${span(item)}`}</text>
      </g>
    })}
    {frame.free.map(([a, b], i) => <rect key={`g${i}`} x={x(a)} y={freeY} width={Math.max(2, x(b) - x(a))} height={rowH - 6} fill="#16a34a" opacity={0.8} />)}
    <text x={2} y={freeY + 10} fontSize="10" fill="#166534">free</text>
    {frame.reach !== null && <g>
      <line x1={x(frame.reach)} x2={x(frame.reach)} y1={0} y2={freeY + rowH} stroke="#dc2626" strokeDasharray="4 3" strokeWidth={2} />
      <text x={x(frame.reach) + 3} y={height - 4} fontSize="10" fill="#dc2626">{`reach ${frame.reach}`}</text>
    </g>}
    <text x={pad} y={height - 4} fontSize="10" fill="#64748b" textAnchor="middle">{lo}</text>
    {hi !== lo && <text x={width - pad} y={height - 4} fontSize="10" fill="#64748b" textAnchor="middle">{hi}</text>}
  </svg>
}

function BeatView({ beat }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    {frame.items.length > 0 && <TimelinePicture frame={frame} />}
    <p>Reach: <output>{frame.reach === null ? 'none yet' : frame.reach}</output>; free gaps: <output>{gapText(frame.free)}</output></p>
    <p style={{ fontSize: '0.85em' }}>Bars are colored by owner (E0, E1, ...). The amber outline is the interval being handled; faded bars are already swept. The dashed red line is reach; green bars are recorded free gaps.</p>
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
    {beats[0].run && <p><em>This scene uses a separate authored schedule so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
