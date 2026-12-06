// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Each implementation scene shows the frames of one kind of decision in the code.
const IMPLEMENTATION_PHASES = {
  'impl-start': ['init'],
  'impl-check': ['check'],
  'impl-before': ['before', 'done_early'],
  'impl-after': ['after'],
  'impl-merge': ['merge'],
  'impl-done': ['done'],
}

// Authored inputs for scenes that need a run the user may not have. These are our own examples.
const SAMPLE_INPUTS = {
  'impl-before': '{"intervals":[[4,6],[8,9]],"newInterval":[1,2]}',
  'impl-after': '{"intervals":[[1,2],[6,7]],"newInterval":[4,5]}',
  'impl-merge': '{"intervals":[[1,3],[6,9]],"newInterval":[2,5]}',
  'intuition-sorted-scan': '{"intervals":[[1,2],[6,7],[9,10]],"newInterval":[3,4]}',
}

const EDGE_INPUTS = {
  'edge-empty-list': '{"intervals":[],"newInterval":[3,4]}',
  'edge-touching': '{"intervals":[[1,3]],"newInterval":[3,5]}',
  'edge-covers-all': '{"intervals":[[2,3],[5,6]],"newInterval":[0,9]}',
  'edge-fits-gap': '{"intervals":[[1,2],[6,7]],"newInterval":[3,4]}',
}

const SCENE_TEXT = {
  'input-output': 'The input is an object with two fields. intervals is a sorted list of [start, end] pairs that do not overlap, and newInterval is one more [start, end] pair. The output is the sorted, non-overlapping list after inserting newInterval and merging any overlaps.',
  'expected-answer': 'Every existing interval that overlaps the new one is absorbed into a single merged interval. Intervals that finish before it, or start after it, stay as they are. The answer keeps the original order.',
  'intuition-sorted-scan': 'The existing intervals are already sorted and disjoint. Once an interval starts after the new one ends, every later interval starts even later, so none of them can overlap the new one. The scan can stop there and append the rest.',
  'impl-start': 'Read the new interval into two working values, newStart and newEnd, and start with an empty result. These two values may widen as overlaps are found.',
  'impl-check': 'For each existing interval, compare the new end with its start. If the new end is smaller, the new interval lies fully before this one. Otherwise, compare this interval end with the new start to see whether it finishes earlier.',
  'impl-before': 'The new interval ends before this interval starts. Nothing later can overlap it, so place the new interval now, append the untouched suffix and return.',
  'impl-after': 'This interval ends before the new one starts, so it cannot touch the new interval. Keep it in the result unchanged.',
  'impl-merge': 'This interval reaches into the new interval, so both are absorbed. The merged span takes the smaller start and the larger end. Touching endpoints count as overlap, because the intervals are closed.',
  'impl-done': 'If the loop finishes without an early return, every existing interval was either kept or absorbed. Append the working new interval as the last entry, then return the result.',
  'edge-empty-list': 'With no existing intervals, the loop never runs. The new interval is simply appended, which gives a one-element result.',
  'edge-touching': 'Intervals that share an endpoint overlap. Here [1, 3] and [3, 5] meet at 3, so they merge into [1, 5].',
  'edge-covers-all': 'When the new interval covers every existing interval, each one is absorbed. The result is one interval that spans the whole range.',
  'edge-fits-gap': 'The new interval fits in the gap between two existing intervals without touching either one. Both neighbours are kept, and the new interval sits between them.',
  'chosen-strategy': 'The single pass is the chosen strategy. It visits each interval once, uses the sorted order to stop early, and needs only the output list.',
}

// Authored inputs for the first two scenes come from the user's run.
const pct = (value, min, span) => ((value - min) / span) * 100

// Draws the existing intervals, the working new interval and the result so far on one shared number line.
function IntervalPicture({ input, frame }) {
  const values = [0, ...input.intervals.flat(), ...input.newInterval, ...frame.result.flat()]
  const min = Math.min(...values)
  const span = Math.max(Math.max(...values) - min, 1)
  const bar = (start, end) => ({ left: `${pct(start, min, span)}%`, width: `${Math.max(pct(end, min, span) - pct(start, min, span), 3)}%` })
  const newStart = frame.newStart ?? input.newInterval[0]
  const newEnd = frame.newEnd ?? input.newInterval[1]
  const current = frame.index ?? -1
  const barStyle = { position: 'absolute', top: 3, height: 20, borderRadius: 4, fontSize: '0.8em', fontWeight: 700, display: 'flex', alignItems: 'center', padding: '0 6px', whiteSpace: 'nowrap', overflow: 'hidden' }
  const lane = { position: 'relative', flex: 1, height: 26, background: 'var(--surface)', borderRadius: 4, overflow: 'hidden' }
  const row = { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }
  const label = { width: 44, textAlign: 'right', fontFamily: 'monospace', fontSize: '0.8em' }
  return <div aria-label="Interval picture" style={{ margin: '8px 0' }}>
    {input.intervals.map((pair, index) => {
      const isCurrent = index === current
      const isDone = current >= 0 && index < current
      return <div key={`e${index}`} style={row}>
        <span style={label}>[{index}]</span>
        <div style={lane}>
          <div style={{ ...barStyle, ...bar(pair[0], pair[1]), background: isCurrent ? '#fde68a' : '#e0f2fe', border: `1px solid ${isCurrent ? '#b45309' : '#0ea5e9'}`, color: isCurrent ? '#78350f' : '#0c4a6e', opacity: isDone ? 0.55 : 1 }}>[{pair[0]}, {pair[1]}]</div>
        </div>
      </div>
    })}
    <div style={row}>
      <span style={label}>new</span>
      <div style={lane}>
        <div style={{ ...barStyle, ...bar(newStart, newEnd), background: '#ede9fe', border: '2px dashed #7c3aed', color: '#4c1d95' }}>[{newStart}, {newEnd}]</div>
      </div>
    </div>
    <p style={{ margin: '6px 0 2px', fontSize: '0.85em' }}>Result so far ({frame.result.length}):</p>
    {frame.result.length === 0 ? <em>none yet</em> : frame.result.map((pair, index) => <div key={`r${index}`} style={row}>
      <span style={label}>R{index}</span>
      <div style={lane}><div style={{ ...barStyle, ...bar(pair[0], pair[1]), background: '#dcfce7', border: '1px solid #16a34a', color: '#14532d' }}>[{pair[0]}, {pair[1]}]</div></div>
    </div>)}
  </div>
}

// The compare line for check frames: the two numbers, the comparison result and what it means.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

// Returns the run to draw from: the user's run when it reaches the phase, otherwise an authored sample.
function sceneRun(run, frameTest, fallbackInput) {
  if (run?.frames?.some(frameTest)) return run
  return buildTrace(parseInput(fallbackInput))
}

function framesFor(scene, run) {
  const phases = IMPLEMENTATION_PHASES[scene.id]
  const test = frame => phases.includes(frame.phase)
  const source = sceneRun(run, test, SAMPLE_INPUTS[scene.id] ?? SAMPLE_INPUTS['impl-merge'])
  return { source, frames: source.frames.filter(test) }
}

// Shows the frames of one implementation step in code order, each with its own picture.
function ImplementationScene({ scene, run }) {
  const { source, frames } = framesFor(scene, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <Comparison compare={frame.compare} />
    <IntervalPicture input={source.input} frame={frame} />
  </li>)}</ol>
}

// Shows the final frame of an authored run together with each frame message.
function EdgeExample({ input }) {
  const trace = buildTrace(parseInput(input))
  const last = trace.frames[trace.frames.length - 1]
  return <>
    <p>Example input: <code>{input}</code></p>
    <ol>{trace.frames.map((frame, index) => <li key={index}>{frame.message}</li>)}</ol>
    <IntervalPicture input={trace.input} frame={last} />
    <p>Result: <output>{JSON.stringify(trace.result)}</output></p>
  </>
}

// Picture of the user's own run from the first frame, to show the starting state.
function StartPicture({ run }) {
  const first = run.frames[0]
  return <IntervalPicture input={run.input} frame={first} />
}

function FinalPicture({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <IntervalPicture input={run.input} frame={last} />
    <p>Result for the current input: <output>{JSON.stringify(run.result)}</output></p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (IMPLEMENTATION_PHASES[scene.id]) {
    const { frames } = framesFor(scene, run)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <ImplementationScene scene={scene} run={run} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample input={EDGE_INPUTS[id]} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StartPicture run={run} />
  </>

  if (id === 'expected-answer' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalPicture run={run} />
  </>

  if (id === 'intuition-sorted-scan') {
    const sample = sceneRun(run, frame => frame.phase === 'before' || frame.phase === 'done_early', SAMPLE_INPUTS[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <IntervalPicture input={sample.input} frame={sample.frames[sample.frames.length - 1]} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
