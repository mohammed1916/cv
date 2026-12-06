// Guided-story scenes for Reorganize String. Every picture is drawn from a frame of buildTrace,
// so the counts, feasibility check, slot writes and wrap points match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are building' },
  { id: 'intuition-parity', title: 'Why every other slot works' },
  { id: 'build-count', title: 'Count each letter' },
  { id: 'build-check', title: 'Can the busiest letter fit?' },
  { id: 'build-place', title: 'Write a letter, skip a slot' },
  { id: 'build-wrap', title: 'Even slots full: switch to odd' },
  { id: 'done', title: 'Join the slots' },
  { id: 'edge-impossible', title: 'One letter is too common' },
  { id: 'edge-single', title: 'A one-letter string' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We get a word made of lowercase letters and may shuffle its letters however we like. The goal is an arrangement where no letter sits right beside a copy of itself. If no shuffle can achieve that, the answer is the empty string.',
  'intuition-parity': 'Reason first: slots 0, 2, 4 and so on never touch each other, and neither do slots 1, 3, 5. A string of length n has ceil(n/2) even slots, so a letter can be spread out only if it appears at most that many times. Placing the most frequent letter first on the even slots guarantees it fits. Every later letter has fewer copies, so when the walk wraps from the last even slot to slot 1, the copies of the letter that straddles the wrap are still at least one slot apart.',
}

// Authored edge inputs (not taken from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-impossible': { input: 'kkkkm', check: result => result === '' },
  'edge-single': { input: 'q', check: result => result === 'q' },
}

const PHASE_BY_SCENE = {
  'build-count': 'count',
  'build-check': 'check',
  'build-place': 'place',
  'build-wrap': 'wrap',
  done: 'done',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

// Narration for one frame, built only from fields the trace records.
function narrate(frame, run) {
  const n = frame.res.length
  switch (frame.phase) {
    case 'start':
      return `The input has ${plural(n, 'letter')}, so we prepare ${plural(n, 'empty slot')} for the answer.`
    case 'count': {
      const list = frame.counts.map(([c, k]) => `'${c}' ${k}`).join(', ')
      return `Tallying the letters gives ${list}. Sorting by count puts '${frame.counts[0][0]}' first, because the busiest letter is the hardest to space out.`
    }
    case 'check': {
      const { left, right, op } = frame.compare
      return op === '>'
        ? `'${frame.letter}' needs ${left.value} pairwise separated slots, but a length-${n} string only has ${right.value}. Two copies would be forced side by side, so we stop here.`
        : `'${frame.letter}' needs ${left.value} separated slots and ${right.value} are available, so a valid arrangement exists and we start filling.`
    }
    case 'place': {
      const parity = frame.i % 2 === 0 ? 'even' : 'odd'
      return `'${frame.letter}' goes into ${parity} slot ${frame.i}. The pointer then jumps by two, so the next letter written cannot land beside this one.`
    }
    case 'wrap': {
      const { left } = frame.compare
      if (frame.res.every(Boolean)) return `The pointer reached ${left.value}, beyond the last slot ${n - 1}. The code still resets it to 1, but every slot is already filled, so the loop simply ends.`
      return `The pointer reached ${left.value}, beyond the last slot ${n - 1}. All even slots are taken, so the walk restarts at slot 1 and fills the odd slots in the same two-step rhythm.`
    }
    case 'done':
      return run.result
        ? `Every slot is filled. Reading them left to right gives "${run.result}", and no neighbouring pair matches.`
        : 'The feasibility check failed, so no slot was written and the answer is the empty string.'
    default:
      return frame.message
  }
}

function toBeats(frames, keep, title, run) {
  return frames.filter(keep).map(frame => ({ title, narration: narrate(frame, run), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, check } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (!check(trace.result)) throw new Error(`Edge scene ${id} got unexpected result "${trace.result}"`)
    return toBeats(trace.frames, () => true, title, trace).map(beat => ({ ...beat, run: trace }))
  }
  if (!run?.input || !run.frames) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(run.frames, f => f.phase === phase, title, run)
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(run.frames, () => true, title, run)
}

function SlotsPicture({ frame }) {
  const n = frame.res.length
  const size = Math.max(14, Math.min(34, Math.floor(480 / Math.max(1, n))))
  const width = n * size + 2
  const height = size + 20
  return <svg role="img" aria-label="Result slots; even slots are filled first, then odd slots" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {frame.res.map((ch, idx) => {
      const active = idx === frame.i
      const fill = active ? '#f59e0b' : ch ? (ch === frame.letter ? '#99f6e4' : '#e2e8f0') : '#ffffff'
      return <g key={idx}>
        <rect x={1 + idx * size} y={1} width={size} height={size} fill={fill} stroke={idx % 2 === 0 ? '#0f766e' : '#94a3b8'} strokeWidth={active ? 3 : 1} />
        {size >= 14 && <text x={1 + idx * size + size / 2} y={1 + size / 2 + 4} textAnchor="middle" fontSize="12">{ch || ''}</text>}
        {size >= 20 && <text x={1 + idx * size + size / 2} y={size + 15} textAnchor="middle" fontSize="9" fill="#475569">{idx}</text>}
      </g>
    })}
  </svg>
}

function BeatView({ beat }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <SlotsPicture frame={frame} />
    <p>Counts, busiest first: <output>{frame.counts.map(([c, k]) => `${c}:${k}`).join('  ')}</output></p>
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <p style={{ fontSize: '0.85em' }}>Teal borders mark even slots. Amber is the slot just written; light teal shows other copies of the same letter.</p>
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
    {beats[0].run && <p><em>This scene uses a separate authored string, "{beats[0].run.input}", so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
