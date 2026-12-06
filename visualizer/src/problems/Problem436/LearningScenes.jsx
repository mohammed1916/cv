// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs, written for this site. Each edge scene shows one of them.
export const edgeExamples = [
  { sceneId: 'edge-single', label: 'One interval', input: '[[2,5]]' },
  { sceneId: 'edge-no-candidate', label: 'Nothing starts late enough', input: '[[2,5],[7,9]]' },
  { sceneId: 'edge-exact-match', label: 'A start equal to an end counts', input: '[[3,3],[5,6]]' },
  { sceneId: 'edge-unsorted', label: 'Input not sorted by start', input: '[[4,8],[1,3],[6,7]]' },
]

const traceFor = input => buildTrace(parseInput(input))

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-sort': frame => frame.phase === 'sort_starts',
  'impl-query': frame => frame.phase === 'query',
  'impl-search': frame => frame.phase === 'search',
  'impl-decide': frame => frame.phase === 'decide',
  'impl-record': frame => frame.phase === 'record',
  'impl-done': frame => frame.phase === 'complete',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with every answer set to -1, meaning no right interval has been found yet.',
  'impl-sort': 'Sort the interval indices by start. The sorted starts are what the binary search runs on.',
  'impl-query': 'For each interval, the query is its end. Reset the window to the whole sorted list.',
  'impl-search': 'Check the middle position of the live window. Its start is compared with the query end.',
  'impl-decide': 'A start at or after the end is a candidate, so keep it and search left. Otherwise search right.',
  'impl-record': 'When the window is empty, the last candidate (if any) gives this interval its answer.',
  'impl-done': 'Every interval has an answer, so the result list is returned.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of intervals, each written as [start, end] with start at most end. The output has one number per interval: the index of the right interval, or -1 when there is none.',
  'expected-answer': 'The right interval of interval i is the interval j whose start is the smallest start that is at least end of i. An equal start counts. If no start is large enough, the answer is -1.',
  'req-unique-starts': 'Every start is unique, so each sorted position names exactly one interval. That keeps the answer for each query unambiguous.',
  'intuition-sort-first': 'Scanning all starts for every end costs too much. Sorting the starts once lets each query use binary search, because the starts to the right of a point are all larger.',
  'intuition-window': 'The window [low, high] holds the sorted positions that could still be the answer. Each comparison removes half of it.',
  'edge-single': 'With one interval there is only one start, and it sits below its own end. No start is at least that end, so the answer is -1.',
  'edge-no-candidate': 'Here no start is at least the first end, so the window empties without a candidate.',
  'edge-exact-match': 'Interval 0 ends at 3, and the start of interval 0 is also 3. An exact match is eligible, so interval 0 answers 0 and the second interval has no start at or after 6.',
  'edge-unsorted': 'The intervals are not in start order. The answer still uses the original index, not the sorted position.',
  'alt-scan-all': 'A simpler method compares every interval with every other one. That is O(n^2), which is too slow for 20000 intervals.',
  'chosen-strategy': 'The chosen method sorts once, then runs a binary search per interval. Sorting costs O(n log n) and each search costs O(log n).',
}

const STATE = {
  base: { minWidth: 58, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  window: { background: '#e0f2fe', color: '#0f172a' },
  mid: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  best: { background: '#bbf7d0', color: '#0f172a', fontWeight: 700 },
}

// The sorted starts as a row. Window, mid and best are highlighted; each cell shows the interval it belongs to.
function StartStrip({ frame }) {
  if (!frame.starts?.length) return <p><em>The starts are not sorted yet.</em></p>
  return <div aria-label="Sorted starts" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.starts.map((value, pos) => {
      const inWindow = frame.low !== null && frame.high !== null && pos >= frame.low && pos <= frame.high
      const kind = frame.mid === pos ? 'mid' : frame.best === pos ? 'best' : inWindow ? 'window' : 'kept'
      return <span key={pos} style={{ ...STATE.base, ...STATE[kind] }}>
        <small>pos {pos}</small>
        <strong>{value}</strong>
        <small>interval {frame.order[pos]}</small>
      </span>
    })}
  </div>
}

// The answer table as the frame leaves it. The current interval is marked.
function AnswerTable({ run, frame }) {
  return <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
    <thead><tr><th style={{ textAlign: 'left' }}>Interval</th><th style={{ textAlign: 'left' }}>Answer</th></tr></thead>
    <tbody>{run.input.map(([start, end], index) => <tr key={index} style={frame?.i === index ? { background: '#fef9c3', color: '#0f172a' } : undefined}>
      <td>{index}: [{start}, {end}]</td>
      <td>{frame && frame.result[index] !== -1 ? frame.result[index] : '-1 for now'}</td>
    </tr>)}</tbody>
  </table>
}

// Replays the whole run for a plain scene, or uses an authored sample when the run is not usable.
function sampleRun(run, fallback) {
  return run?.input?.length ? run : traceFor(fallback)
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <AnswerTable run={run} frame={last} />
    <p>Result for the current input: <output>{JSON.stringify(run.result)}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: <code>{example.input}</code></p>
    <AnswerTable run={sample} frame={sample.frames[sample.frames.length - 1]} />
    <p>Result for this example: <output>{JSON.stringify(sample.result)}</output></p>
  </section>
}

// The brute-force comparison for one interval: every start is checked against its end.
function ScanAll({ run }) {
  const first = run.input[0] ?? [0, 0]
  return <>
    <p>For interval 0 with end {first[1]}, every one of the {run.input.length} starts is checked. Repeating this for every interval is the slow part.</p>
    <StartStrip frame={{ starts: run.input.map(([s]) => s), order: run.input.map((_, i) => i), low: 0, high: run.input.length - 1, mid: null, best: null }} />
  </>
}

// Each frame of one phase is shown as a step, with the window it used.
function PhaseSteps({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <StartStrip frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}: {frame.compare.verdict}</p>}
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const active = sampleRun(run, '[[4,8],[1,3],[6,7]]')

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <PhaseSteps run={active} filter={IMPLEMENTATION_FILTERS[id]} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={active} />
  </>

  if (id === 'alt-scan-all') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ScanAll run={active} />
  </>

  if (id === 'intuition-window') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseSteps run={active} filter={IMPLEMENTATION_FILTERS['impl-search']} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Narration for each scene. Implementation scenes list their trace frames; text scenes return one beat.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
