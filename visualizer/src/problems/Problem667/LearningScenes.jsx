// Guided-story scenes for Problem 667. Every picture is drawn from a frame of the trace in algorithm.js.
// Scene order: the pointers are set, each zig-zag placement, the stop test, the consecutive tail, the result.
import { buildTrace, parseInput } from './algorithm.js'

export const LINE_SCENES = [
  { id: 'setup', line: 2, title: 'Set up the two ends' },
  { id: 'zigzag-place', line: 7, title: 'Take from one end' },
  { id: 'zigzag-stop', line: 6, title: 'Check whether the zig-zag is finished' },
  { id: 'consecutive-tail', line: 10, title: 'Append the consecutive tail' },
  { id: 'result', line: 11, title: 'Return the arrangement' },
]

const SCENE_BY_ID = Object.fromEntries(LINE_SCENES.map(scene => [scene.id, scene]))

// Authored inputs, used only when a run never reaches a line (for example, no tail when n = k + 1).
const FALLBACK_INPUT = '{"n":3,"k":1}'
const FALLBACK_BY_LINE = {
  10: '{"n":5,"k":2}',
}

export const SCENE_TEXT = {
  setup: 'Two pointers mark the unused range. The low pointer starts at 1 and the high pointer starts at k + 1. Nothing is placed yet, and the zig-zag will use both of them.',
  'zigzag-place': 'Each placement takes the next value from one end and moves that pointer inward. Alternating the ends makes each gap between neighbours one of k, k − 1, … 1.',
  'zigzag-stop': 'This test asks whether k + 1 numbers are placed. Once it is, every difference the zig-zag can make has been used, so the loop ends.',
  'consecutive-tail': 'The remaining values are added in increasing order. Each new value is one more than the one before it, so every new gap is 1, which the zig-zag already produced.',
  result: 'The array now holds every value from 1 to n once, and its adjacent differences take exactly k distinct values.',
}

// Returns the frames that run on one pseudocode line. If the run never reaches that line, uses an authored input.
function framesFor(run, line) {
  const own = run.frames.filter(frame => frame.activeLine === line)
  if (own.length) return { frames: own, sampleInput: null }
  const input = FALLBACK_BY_LINE[line] ?? FALLBACK_INPUT
  const fallback = buildTrace(parseInput(input))
  return { frames: fallback.frames.filter(frame => frame.activeLine === line), sampleInput: input }
}

const ROW = { display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }
const TILE = { minWidth: 32, padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', textAlign: 'center' }
const PLACED = { background: '#ccfbf1', borderColor: '#0f766e' }
const PENDING = { background: 'transparent', borderStyle: 'dashed', opacity: 0.6 }

// The permutation so far, with the newest value highlighted. Unplaced values are dashed.
function Permutation({ frame }) {
  const placed = frame.perm
  const newest = placed.length - 1
  return <div aria-label="Permutation so far" style={ROW}>
    {placed.map((value, index) => <span key={index} style={{ ...TILE, ...PLACED, ...(index === newest ? { fontWeight: 700 } : null) }}>{value}</span>)}
    {frame.phase === 'start' && <span style={{ ...TILE, ...PENDING }}>…</span>}
  </div>
}

// One frame of the line: the pointers, what happened, and the distinct differences so far.
function FrameBeat({ frame }) {
  return <li>
    <p><strong>{frame.message}</strong></p>
    <Permutation frame={frame} />
    {frame.lo !== undefined && <p>Pointers: lo = {frame.lo}, hi = {frame.hi}.</p>}
    <p>Distinct differences so far: {frame.diffs.length ? frame.diffs.join(', ') : 'none yet'}</p>
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}: {frame.compare.verdict}</p>}
    <p>{frame.why}</p>
  </li>
}

// Scene steps for the guided journey: one beat per frame that runs on this scene's line.
export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info || !run) return []
  const { frames } = framesFor(run, info.line)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[info.id]} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info) return <p>{scene.title}</p>
  if (!run) return <p>No valid input.</p>
  const { frames, sampleInput } = framesFor(run, info.line)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    {sampleInput && <p><em>This input never reaches this line, so the example below uses an authored input: {sampleInput}.</em></p>}
    <ol>{frames.map((frame, index) => <FrameBeat key={index} frame={frame} />)}</ol>
  </>
}
