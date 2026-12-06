// Scenes for the guided story. Every picture is drawn from the same trace frames the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs for the edge scenes. They are not copied from any problem statement.
const EDGE_EXAMPLES = [
  { sceneId: 'edge-single', label: 'One value', input: '[7]' },
  { sceneId: 'edge-gap-at-end', label: 'A gap closes the run before the last value', input: '[3, 4, 6]' },
  { sceneId: 'edge-negative-run', label: 'A run that crosses zero', input: '[-3, -2, -1, 0]' },
  { sceneId: 'edge-no-runs', label: 'No two values are consecutive', input: '[2, 5, 9]' },
  { sceneId: 'edge-boundary', label: 'Largest 32-bit values', input: '[2147483646, 2147483647]' },
]

// Implementation scenes show the trace frames that match one kind of decision.
const IMPLEMENTATION_FILTERS = {
  'impl-init': frame => frame.phase === 'init',
  'impl-start': frame => frame.phase === 'start',
  'impl-extend': frame => frame.phase === 'extend',
  'impl-close': frame => frame.phase === 'close',
  'impl-done': frame => frame.phase === 'done',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a sorted list of unique integers. The output is the smallest list of ranges that covers every value exactly once. A single value is written as itself, and a longer run is written as "start->end".',
  'expected-answer': 'The ranges come out in the same order as the input. Each value appears in exactly one range, and no two ranges can be merged into one. An empty input gives an empty list.',
  'req-consecutive': 'Two neighbouring values belong to the same run only when the later one is exactly one larger. A gap of two or more always ends a run, because the values in between are missing from the list.',
  'chosen-strategy': 'The scan makes one left-to-right pass. Each value is read once, and a run is written out as soon as it ends, so the work grows only with the number of values. The output list is the only extra storage.',
  'edge-single': 'With one value there is nothing to extend. The run starts and ends at that value, so it is written as the value itself.',
  'edge-gap-at-end': 'The run 3 and 4 is closed by the gap before 6. The last value 6 forms its own run, so the answer has two ranges. The loop must close a run even when it is followed by a gap rather than the end of the list.',
  'edge-negative-run': 'Negative numbers follow the same rule. -3, -2, -1 and 0 each sit exactly one above the value before them, so they form one range written as "-3->0".',
  'edge-no-runs': 'Every value is at least two above the one before it. Each run is a single value, so every value is written on its own.',
  'edge-boundary': 'The values are at the 32-bit limit, but the rule does not change. The check is only "one larger than the previous value", so the range is written as "2147483646->2147483647".',
}

// Pseudocode line for each implementation scene, so the story says where the code is running.
const IMPLEMENTATION_TEXT = {
  'impl-init': 'Lines 2 and 3 run first: the ranges list is empty and the index starts at 0.',
  'impl-start': 'Line 5 reads the value at the current index as the start of a new run.',
  'impl-extend': 'Lines 6 and 7 extend the run while the next value is exactly one larger.',
  'impl-close': 'Lines 8 to 10 record the run end, write the range out, and move the index past it.',
  'impl-done': 'Line 11 returns the ranges, because the index has reached the end of the list.',
}


function ValueStrip({ nums, shadeFrom = -1, shadeTo = -1, current = -1 }) {
  if (!nums.length) return <p><em>No values.</em></p>
  return <div aria-label="Sorted values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const shaded = index >= shadeFrom && index <= shadeTo && shadeFrom >= 0
      return <span key={index} style={{
        minWidth: 34, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, padding: '5px 8px', borderRadius: 6,
        border: shaded ? '1px solid #10b981' : '1px solid var(--border)',
        background: shaded ? '#d1fae5' : 'var(--surface)', color: shaded ? '#0f172a' : 'var(--text)',
        outline: index === current ? '3px solid #f59e0b' : 'none', outlineOffset: 1,
      }}>{value}</span>
    })}
  </div>
}

function RangeList({ ranges, fresh = false }) {
  if (!ranges.length) return <p><em>No ranges yet.</em></p>
  return <div aria-label="Ranges" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {ranges.map((text, index) => <span key={index} style={{
      padding: '5px 9px', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700,
      border: fresh && index === ranges.length - 1 ? '2px solid #059669' : '1px solid #10b981',
      background: fresh && index === ranges.length - 1 ? '#a7f3d0' : '#ecfdf5', color: '#065f46',
    }}>"{text}"</span>)}
  </div>
}

// The comparison the code makes, written out with its verdict.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label} <output>{compare.right.value}</output>.
    {' '}{compare.verdict}
  </p>
}

// Index range of the run that is open at a frame: from the run start to the current index.
function runSpan(nums, frame) {
  if (frame.start === null || frame.start === undefined) return { from: -1, to: -1 }
  return { from: nums.indexOf(frame.start), to: frame.i }
}

function ImplementationFrames({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const nums = run.input
  return <ol>{frames.map((frame, index) => {
    const span = runSpan(nums, frame)
    return <li key={index}>
      <p>{frame.message}</p>
      <ValueStrip nums={nums} shadeFrom={span.from} shadeTo={span.to} current={frame.i} />
      <CompareBox compare={frame.compare} />
      <RangeList ranges={frame.ranges} fresh={frame.phase === 'close'} />
    </li>
  })}</ol>
}

function Outcome({ run }) {
  return <>
    <ValueStrip nums={run.input} />
    <p>Ranges for the current input:</p>
    <RangeList ranges={run.result} />
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <ValueStrip nums={sample.input} />
    <RangeList ranges={sample.result} />
  </section>
}

// The two comparisons from the consecutive rule, shown on fixed values so the rule is visible without a run.
function ConsecutiveRule() {
  const pairs = [[4, 5], [5, 7]]
  return <ul>{pairs.map(([previous, next]) => <li key={previous}>
    {previous} then {next}: {next} is {next === previous + 1 ? `${previous} + 1, so the run continues` : `not ${previous} + 1, so the run ends at ${previous}`}.
  </li>)}</ul>
}

// Shows the whole story for one scene. Each scene draws only data from the run or from its own sample.
export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <ImplementationFrames run={run} filter={IMPLEMENTATION_FILTERS[id]} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-consecutive') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ConsecutiveRule />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

// Narration for each scene. Implementation scenes narrate one step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
