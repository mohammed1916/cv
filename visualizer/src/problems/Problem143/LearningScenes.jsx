// Guided story scenes for Problem 143. Each picture is drawn from the trace frames the solver emits,
// so the picture for a code line shows the same state that line produces.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs, used only when a visitor's run has no frames for a scene (for example, an empty list).
const SAMPLE_INPUT = '[1, 2, 3, 4, 5]'
const sampleRun = () => buildTrace(parseInput(SAMPLE_INPUT))

// Code-line groups. Each scene shows the frames of one phase of the solver.
const PHASE_SCENES = {
  'find-middle': { phase: 'find_mid', title: 'Find the middle', lines: 'lines 4 to 6' },
  'split-halves': { phase: 'split', title: 'Split at the middle', lines: 'line 7' },
  'reverse-second': { phase: 'reverse', title: 'Reverse the second half', lines: 'line 8' },
  'weave-output': { phase: 'weave', title: 'Weave the halves', lines: 'lines 9 to 12' },
  'done-output': { phase: 'done', title: 'Reordered list', lines: 'line 13' },
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of values. The output keeps every value but reorders them as the first, the last, the second, the second-to-last, and so on.',
  'find-middle': 'Slow moves one place per step and fast moves two. When fast can go no further, slow sits at the end of the first half.',
  'split-halves': 'Everything up to and including the slow index is the front half. Everything after it is the back half, which is reversed next.',
  'reverse-second': 'The back half is read from its end, so its last value is the first one woven in after the front value.',
  'weave-output': 'Each step takes one value from the front half, then one from the reversed back half, until the front half is used up.',
  'done-output': 'The woven values are the reordered list. Every original value appears exactly once.',
  'edge-empty': 'An empty list has no middle and no halves, so the solver returns an empty list straight away.',
  'edge-single': 'One value stays where it is. The middle loop does not run, and the weave appends that value only once.',
  'edge-two': 'With two values, the front half is the first value and the reversed back half is the second, so the order is unchanged.',
  'chosen-strategy': 'Find the middle, reverse the back half, and weave. This is one pass for the middle, one reversal and one weave, so the time is O(n).',
}

// Each scene gets the frames for its phase. The scene ids below are the ones the story uses.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const spec = PHASE_SCENES[scene.id]
  if (!spec) return text ? [{ title: scene.title, narration: text }] : []
  const own = run.frames.filter(frame => frame.phase === spec.phase)
  const frames = own.length ? own : sampleRun().frames.filter(frame => frame.phase === spec.phase)
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.why}`, frame }))
}

const CELL = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, padding: '4px 6px',
  borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
  fontFamily: 'monospace', textAlign: 'center',
}

// A row of values with optional small labels under some cells (for example slow, fast, split).
function ValueRow({ label, values, marks = {}, emphasis = null }) {
  if (!values.length) return <p><em>{label}: nothing here</em></p>
  return <div aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ fontSize: '0.85em', marginBottom: 4 }}>{label}</div>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {values.map((value, index) => {
        const hot = index === emphasis
        return <span key={index} style={{ ...CELL, ...(hot ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 } : null) }}>
          <span>{value}</span>
          <small style={{ fontSize: '0.7em', minHeight: '1em' }}>{marks[index] ?? ''}</small>
        </span>
      })}
    </div>
  </div>
}

function Outcome({ run }) {
  return <>
    <ValueRow label="Input values" values={run.input} marks={Object.fromEntries(run.input.map((_, i) => [i, `${i}`]))} />
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
  </>
}

function MiddleFrame({ run, frame }) {
  const values = run.input
  const marks = {}
  if (frame.slow >= 0) marks[frame.slow] = marks[frame.slow] ? `${marks[frame.slow]} slow` : 'slow'
  if (frame.fast >= 0) marks[frame.fast] = marks[frame.fast] ? `${marks[frame.fast]} fast` : 'fast'
  return <>
    <ValueRow label="Input with slow and fast" values={values} marks={marks} emphasis={frame.slow} />
    {frame.compare && <p>{frame.compare.left.label} is {frame.compare.left.value}, {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</p>}
  </>
}

function SplitFrame({ run, frame }) {
  return <>
    <ValueRow label="Front half" values={frame.firstHalf ?? []} />
    <ValueRow label="Back half" values={run.input.slice(frame.split)} />
  </>
}

function ReverseFrame({ run, frame }) {
  const reversedSoFar = frame.reversing ?? []
  return <>
    <ValueRow label="Back half, original order" values={run.input.slice(frame.split)} />
    <ValueRow label="Reversed so far" values={reversedSoFar} emphasis={reversedSoFar.length - 1} />
  </>
}

function WeaveFrame({ frame }) {
  const front = frame.firstHalf ?? []
  return <>
    <ValueRow label="Front half" values={front} emphasis={frame.step} />
    <ValueRow label="Reversed back half" values={frame.second ?? []} emphasis={frame.step} />
    <ValueRow label="Output so far" values={frame.result ?? []} emphasis={(frame.result ?? []).length - 1} />
  </>
}

function DoneFrame({ frame }) {
  return <ValueRow label="Reordered list" values={frame.result ?? []} />
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const spec = PHASE_SCENES[id]
  const text = SCENE_TEXT[id]

  if (id === 'input-output') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (spec) {
    const source = run.frames.some(frame => frame.phase === spec.phase) ? run : sampleRun()
    const frame = beat?.frame ?? source.frames.filter(item => item.phase === spec.phase).at(-1)
    const shown = { ...source, input: source.input }
    return <>
      <p>{text}</p>
      <p><small>{spec.lines}</small></p>
      {frame && id === 'find-middle' && <MiddleFrame run={shown} frame={frame} />}
      {frame && id === 'split-halves' && <SplitFrame run={shown} frame={frame} />}
      {frame && id === 'reverse-second' && <ReverseFrame run={shown} frame={frame} />}
      {frame && id === 'weave-output' && <WeaveFrame frame={frame} />}
      {frame && id === 'done-output' && <DoneFrame frame={frame} />}
    </>
  }

  if (id === 'edge-empty' || id === 'edge-single' || id === 'edge-two') {
    const example = id === 'edge-empty' ? [] : id === 'edge-single' ? [7] : [8, 9]
    const sample = buildTrace(example)
    return <>
      <p>{text}</p>
      <ValueRow label="Example input" values={example} />
      <p>Result for this example: <output>{sample.result.length ? sample.result.join(', ') : 'empty list'}</output></p>
    </>
  }

  return <p>{text ?? scene.title}</p>
}
