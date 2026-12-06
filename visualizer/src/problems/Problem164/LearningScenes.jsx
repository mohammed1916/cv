// Guided-learning scenes for Problem 164. Every picture is drawn from the trace frames of the
// same run the walkthrough uses. The sample used when a run has no matching frame is authored here.
import { buildTrace, parseInput } from './algorithm.js'

const SAMPLE_INPUT = '[2,9,4,15,8]'

export const SCENES = [
  { id: 'mg-range', title: 'Find the range and choose the bucket width', phase: 'init' },
  { id: 'mg-place', title: 'Place each value into its bucket', phase: 'fill' },
  { id: 'mg-empty', title: 'Skip empty buckets', phase: 'empty' },
  { id: 'mg-compare', title: 'Compare each bucket with the previous maximum', phase: 'scan' },
  { id: 'mg-done', title: 'Return the largest gap', phase: 'done' },
]

const sceneById = id => SCENES.find(scene => scene.id === id)

function framesFor(run, phase) {
  const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
  if (frames.length) return { run, frames }
  const sample = buildTrace(parseInput(SAMPLE_INPUT))
  return { run: sample, frames: sample.frames.filter(frame => frame.phase === phase) }
}

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 7px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 42, textAlign: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  empty: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

// Shows the input values as chips. Values in `highlight` are emphasised.
function ValueRow({ values, highlight = [], label = 'Input values' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => <span key={index} style={{ ...CELL.base, ...(highlight.includes(index) ? CELL.hot : CELL.plain) }}>{value}</span>)}
  </div>
}

// The bucket row: each bucket shows its min–max, or ∅ when empty.
function BucketRow({ buckets, active = -1, scanned = -1 }) {
  return <div aria-label="Buckets" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {buckets.map((bucket, index) => {
      const style = !bucket ? CELL.empty : index === active ? CELL.hot : CELL.plain
      return <span key={index} style={{ ...CELL.base, ...style }}>
        <small>#{index}</small>
        <span>{bucket ? `${bucket[0]}–${bucket[1]}` : '∅'}</span>
        {index === scanned && <small>scanned</small>}
      </span>
    })}
  </div>
}

function Facts({ frame }) {
  return <p style={{ fontSize: 13 }}>
    lo <output>{frame.lo ?? '–'}</output>, hi <output>{frame.hi ?? '–'}</output>, width <output>{frame.size ?? '–'}</output>,
    prev max <output>{frame.prevMax ?? '–'}</output>, best <output>{frame.best ?? 0}</output>
  </p>
}

function RangeScene({ run }) {
  const { run: source, frames } = framesFor(run, 'init')
  const frame = frames[0]
  const n = source.input.length
  const lo = frame.lo
  const hi = frame.hi
  return <>
    <ValueRow values={source.input} highlight={source.input.map((v, i) => (v === lo || v === hi ? i : -1)).filter(i => i >= 0)} />
    <p>The smallest value is <output>{lo}</output> and the largest is <output>{hi}</output>. With {n} values there are {n - 1} gaps to fit, so the width is ⌈({hi} − {lo}) / {n - 1}⌉ = <output>{frame.size}</output>.</p>
    <BucketRow buckets={frame.buckets} />
    <p>{n} empty buckets cover the whole range. A gap inside one bucket is smaller than the width, so the largest gap must start and end in different buckets.</p>
  </>
}

function PlaceScene({ run }) {
  const { frames } = framesFor(run, 'fill')
  return <ol>{frames.map((frame, k) => <li key={k}>
    <ValueRow values={[frame.x]} highlight={[0]} label="Current value" />
    <p>{frame.x} − {frame.lo} = {frame.x - frame.lo}, and ⌊{frame.x - frame.lo} / {frame.size}⌋ = bucket <output>{frame.bucket}</output>.</p>
    <BucketRow buckets={frame.buckets} active={frame.bucket} />
    <p>{frame.why}</p>
  </li>)}</ol>
}

function EmptyScene({ run }) {
  const { frames } = framesFor(run, 'empty')
  return <ol>{frames.map((frame, k) => <li key={k}>
    <BucketRow buckets={frame.buckets} active={frame.bucket} />
    <p>{frame.why}</p>
  </li>)}</ol>
}

function CompareScene({ run }) {
  const { frames } = framesFor(run, 'scan')
  return <ol>{frames.map((frame, k) => <li key={k}>
    <BucketRow buckets={frame.buckets} active={frame.bucket} />
    <p>Bucket minimum <output>{frame.bucket === null ? '–' : frame.buckets[frame.bucket][0]}</output> − previous maximum <output>{frame.prevMax}</output> = gap <output>{frame.gap}</output>. Best is now <output>{frame.best}</output>.</p>
    <p>{frame.why}</p>
  </li>)}</ol>
}

function DoneScene({ run }) {
  const { run: source, frames } = framesFor(run, 'done')
  const frame = frames[frames.length - 1]
  return <>
    <Facts frame={frame} />
    <BucketRow buckets={frame.buckets} />
    <p>The largest gap for this input is <output>{source.result}</output>.</p>
    <p>{frame.why}</p>
  </>
}

const RENDER = {
  'mg-range': RangeScene,
  'mg-place': PlaceScene,
  'mg-empty': EmptyScene,
  'mg-compare': CompareScene,
  'mg-done': DoneScene,
}

export default function LearningScenes({ scene, run }) {
  const Render = RENDER[scene.id]
  if (!Render) return <p>{scene.title}</p>
  return <Render run={run} />
}

// Walkthrough steps: one per trace frame of the scene's phase, with the frame's own reasoning as narration.
export function getLearningSteps({ scene, run }) {
  const known = sceneById(scene?.id)
  if (!known) return []
  const { frames } = framesFor(run, known.phase)
  return frames.map(frame => ({ title: known.title, narration: frame.why ?? frame.message, frame }))
}
