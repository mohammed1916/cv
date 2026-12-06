// Guided-story scenes for Problem 673. Every picture and every narration line comes from the
// frames of buildTrace, so the visual always matches the code line the frame points at.
import { buildTrace } from './algorithm.js'

// Scene order for this problem. The storyGuide has no guidedTutorial stages, so the IDs live here.
export const SCENES = [
  { id: 'base-runs', title: 'Every value is a run of length 1' },
  { id: 'extend-run', title: 'A longer run replaces length and count' },
  { id: 'tie-add', title: 'An equal-length run adds its count' },
  { id: 'answer', title: 'Add the counts of the longest runs' },
]

// Scene id -> trace phases it shows. The storyGuide phase names are accepted as aliases.
const SCENE_PHASES = {
  'base-runs': ['start'],
  'extend-run': ['extend'],
  'tie-add': ['tie'],
  answer: ['done'],
  start: ['start'],
  inspect: ['extend', 'tie'],
  update: ['extend', 'tie'],
  done: ['done'],
}

// Used only when the current input never reaches a scene (for example, a single value has no ties).
// [1,2,4,3,5] reaches both an extend and a tie, so every scene has at least one real frame.
const SAMPLE_INPUT = [1, 2, 4, 3, 5]

function framesFor(scene, run) {
  const phases = SCENE_PHASES[scene?.id]
  if (!phases || !run) return { frames: [], sample: false, input: [] }
  const own = run.frames.filter(frame => phases.includes(frame.phase))
  if (own.length) return { frames: own, sample: false, input: run.input }
  const sampleRun = buildTrace(SAMPLE_INPUT)
  return { frames: sampleRun.frames.filter(frame => phases.includes(frame.phase)), sample: true, input: sampleRun.input }
}

// One beat per matching frame. The text is the frame's own why and message, so nothing is invented.
export function getLearningSteps({ scene, run }) {
  const { frames, sample, input } = framesFor(scene, run)
  const prefix = sample ? `Your input never reaches this step, so this uses the sample ${JSON.stringify(input)}. ` : ''
  return frames.map(frame => ({
    title: scene.title,
    narration: `${prefix}${frame.why} ${frame.message}`,
    frame: { ...frame, input, sample },
  }))
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  i: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  j: { background: 'var(--surface)', color: 'var(--text)', outline: '2px dashed var(--primary)', fontWeight: 700 },
  best: { background: '#22c55e', color: '#0f172a', fontWeight: 700 },
}

function roleOf(frame, index, longest) {
  if (frame.phase === 'done') return frame.table[0][index] === longest ? 'best' : 'plain'
  if (frame.i === index) return 'i'
  if (frame.j === index) return 'j'
  return 'plain'
}

function tagOf(frame, index) {
  if (frame.i === index) return 'i'
  if (frame.j === index) return 'j'
  return ''
}

// One labelled row of cells. Column k always means index k of the input.
function Row({ label, values, frame, longest }) {
  return <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, margin: '4px 0', flexWrap: 'wrap' }}>
    <span style={{ minWidth: 64, fontSize: '0.85em', opacity: 0.8 }}>{label}</span>
    <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {values.map((value, index) => <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '0.7em', minHeight: '1.2em' }}>{label === 'nums' ? tagOf(frame, index) : ''}</span>
        <span style={{ ...CELL.base, ...CELL[roleOf(frame, index, longest)] }}>{value}</span>
      </span>)}
    </div>
  </div>
}

function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <output>{compare.left.label} = {compare.left.value}</output>{' '}
    <strong>{compare.op}</strong>{' '}
    <output>{compare.right.label} = {compare.right.value}</output>
    <br />
    <small>{compare.verdict}</small>
  </p>
}

function Frame({ step }) {
  const frame = step.frame
  const [length, count] = frame.table
  const longest = Math.max(...length)
  return <section aria-label={step.title} style={{ marginBottom: 10 }}>
    <p style={{ fontSize: '0.85em', opacity: 0.8 }}>Code line {frame.activeLine}</p>
    <Row label="nums" values={frame.input} frame={frame} longest={longest} />
    <Row label="length" values={length} frame={frame} longest={longest} />
    <Row label="count" values={count} frame={frame} longest={longest} />
    <Comparison compare={frame.compare} />
    {frame.phase === 'done' && <p><strong>Longest length {longest}; answer = {frame.result}</strong></p>}
    <p>{step.narration}</p>
  </section>
}

export default function LearningScenes({ scene, run, step }) {
  if (step?.frame) return <Frame step={step} />
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This step does not run for the current input.</p>
  return <div>{steps.map((s, index) => <Frame key={index} step={s} />)}</div>
}
