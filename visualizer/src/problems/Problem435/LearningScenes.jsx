// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The input is a list of intervals, each a [start, end] pair with start less than end. The output is the fewest intervals to remove so that no two remaining intervals overlap. Intervals that touch only at an endpoint do not overlap.',
  'intuition-earliest-end': 'An interval that ends early blocks the least room for the rest. So the greedy plan looks at intervals in order of end time. Each interval is kept when it starts at or after the end of the last kept interval.',
  'edge-touching': 'Touching endpoints are allowed. In this example each interval starts exactly where the previous one ends, so every interval can be kept.',
}

// Authored example for the touching-endpoints scene. Not taken from any statement.
const TOUCHING_INPUT = '[[1,2],[2,3],[3,4]]'

// Implementation scenes: one scene per trace phase that the code runs.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-sort': frame => frame.phase === 'sort',
  'impl-check': frame => frame.phase === 'check',
  'impl-keep': frame => frame.phase === 'keep',
  'impl-remove': frame => frame.phase === 'remove',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with no kept interval, so the kept end is minus infinity.',
  'impl-sort': 'Sort the intervals by end time, ascending.',
  'impl-check': 'For each interval, compare its start with the kept end.',
  'impl-keep': 'When the start is at or after the kept end, keep the interval and move the kept end to its end.',
  'impl-remove': 'When the start is before the kept end, the interval overlaps, so count it as removed.',
  'impl-done': 'Every interval has been considered, so the removal count is the answer.',
}

const STATUS_COLOURS = {
  kept: { background: '#86efac', border: '#16a34a' },
  removed: { background: '#fecaca', border: '#dc2626' },
  pending: { background: '#e5e7eb', border: '#9ca3af' },
  current: { background: '#fde68a', border: '#b45309' },
}

// Interval rows on a shared number line. Each row shows its state for the frame it is given.
function TimelineRows({ frame, low, high }) {
  const span = Math.max(1, high - low)
  const pct = value => `${((value - low) / span) * 100}%`
  const keptIndexes = new Set(frame.kept.map(item => item.index))
  const removedIndexes = new Set(frame.removed.map(item => item.index))
  return <div aria-label="Intervals in end-time order" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0' }}>
    {frame.order.map(item => {
      const status = frame.current === item.index ? 'current'
        : keptIndexes.has(item.index) ? 'kept' : removedIndexes.has(item.index) ? 'removed' : 'pending'
      const colours = STATUS_COLOURS[status]
      return <div key={item.index} style={{ display: 'grid', gridTemplateColumns: '90px minmax(0,1fr) 70px', gap: 8, alignItems: 'center', fontSize: 12 }}>
        <span style={{ fontFamily: 'monospace', fontWeight: status === 'current' ? 700 : 400 }}>[{item.start}, {item.end}]</span>
        <div style={{ position: 'relative', height: 20, background: 'var(--surface2, #f3f4f6)', borderRadius: 4, overflow: 'hidden' }}>
          {frame.keptEnd !== null && <i aria-label={`kept end ${frame.keptEnd}`} style={{ position: 'absolute', top: 0, bottom: 0, left: pct(frame.keptEnd), borderLeft: '2px dashed #f59e0b' }} />}
          <b style={{ position: 'absolute', top: 2, bottom: 2, left: pct(item.start), width: `calc(${pct(item.end)} - ${pct(item.start)})`, background: colours.background, border: `1px solid ${colours.border}`, borderRadius: 3, fontWeight: 400, fontSize: 10, color: '#0f172a', overflow: 'hidden', whiteSpace: 'nowrap', textDecoration: status === 'removed' ? 'line-through' : 'none' }}>{status}</b>
        </div>
        <span style={{ fontSize: 11, textAlign: 'center' }}>{status}</span>
      </div>
    })}
  </div>
}

// Shows the comparison that the check line makes, using the frame's compare fields.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op === '>=' ? '≥' : compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

function Counters({ frame }) {
  return <p style={{ fontSize: 12 }}>
    kept end <output>{frame.keptEnd === null ? '−∞' : frame.keptEnd}</output> · kept <output>{frame.kept.length}</output> · removed <output>{frame.removedCount}</output>
  </p>
}

// Shows the frames for one code phase on a single number line, one frame per step.
function PhaseFrames({ run, filter, id }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const low = Math.min(...run.input.map(item => item.start))
  const high = Math.max(...run.input.map(item => item.end))
  return <ol>{frames.map((frame, index) => <li key={`${id}-${index}`}>
    <p>{frame.message}</p>
    <TimelineRows frame={frame} low={low} high={high} />
    <Comparison compare={frame.compare} />
    <Counters frame={frame} />
  </li>)}</ol>
}

// The touching example uses its own trace, so the picture does not depend on the user's input.
function TouchingExample() {
  const sample = buildTrace(parseInput(TOUCHING_INPUT))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p>Example intervals: <code>{TOUCHING_INPUT}</code></p>
    <TimelineRows frame={last} low={Math.min(...sample.input.map(item => item.start))} high={Math.max(...sample.input.map(item => item.end))} />
    <p>Result for this example: <output>{sample.result}</output> removed.</p>
  </section>
}

// Reads only the trace frames. It returns one beat per frame for code scenes, and one beat for text scenes.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message} ${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <PhaseFrames run={run} filter={IMPLEMENTATION_FILTERS[id]} id={id} />
    </>
  }

  if (id === 'edge-touching') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TouchingExample />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
