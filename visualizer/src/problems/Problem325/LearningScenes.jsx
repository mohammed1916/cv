// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The prefix sums, the first-seen map and the best span all come from the trace frames in algorithm.js.
import { buildTrace, parseInput } from './algorithm.js'

// Authored examples. These are independent inputs, not statement examples.
const SAMPLE_INPUT = '{"nums":[2,-1,2,4,-3,1],"k":3}'
const ZERO_START_INPUT = '{"nums":[4,-4,7],"k":0}'

const SCENE_TEXT = {
  'input-output': 'The input is an integer array nums and a target k. The output is the length of the longest contiguous run of numbers whose sum is exactly k, or 0 when no run works.',
  'prefix-sums': 'A prefix sum is the total of every number from the start up to the current index. The difference between two prefix sums is the sum of the numbers between them, so the prefix sums carry all the information we need.',
  'needed-prefix': 'For a span that ends at the current index to sum to k, the prefix sum at the start of that span must equal the current prefix minus k. That is the one value to look up.',
  'span-compare': 'When the needed prefix was seen earlier, the span after its index ends here. Its length is the current index minus that earlier index. It replaces the best length only when it is longer.',
  'remember-first': 'Each prefix sum is stored only at its first index. An earlier index gives a longer span for every later match, so a later repeat of the same prefix is never stored over it.',
  'edge-zero-start': 'Prefix sum 0 is stored at index -1 before the loop starts. A span that begins at index 0 is then found in the same way as every other span.',
  'impl-start': 'Start with the map holding prefix sum 0 at index -1, the running prefix at 0, and the best length at 0.',
  'impl-extend': 'For each number, add it to the running prefix sum. This is the only arithmetic done for each index.',
  'impl-lookup': 'Look up the prefix sum prefix minus k. If it is in the map, the span after its index sums to k, and the length can update the best.',
  'impl-remember': 'Store the current prefix sum only when it has not been stored before. The earlier index is always kept.',
  'impl-done': 'After the last number, the best length is the answer. It is 0 when no span matched.',
  'chosen-result': 'The answer is the best length found during the single pass. The pass visits each number once, and each map step is a single lookup or insert.',
}

// Scene order used by the walkthrough. Each id is a stable key for one picture.
export const SCENE_IDS = [
  'input-output', 'prefix-sums', 'needed-prefix', 'span-compare', 'remember-first',
  'edge-zero-start', 'impl-start', 'impl-extend', 'impl-lookup', 'impl-remember', 'impl-done', 'chosen-result',
]

const frameSample = input => buildTrace(parseInput(input))

const CELL = {
  base: { minWidth: 46, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  span: { background: 'var(--surface)', color: 'var(--text)', outline: '2px solid var(--primary)' },
}

// The numbers in order, each with its index. Cells in the span from the match can be highlighted.
function NumberRow({ nums, current = null, span = null, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const inSpan = span && index >= span.start && index <= span.end
      const style = { ...CELL.base, ...(index === current ? CELL.current : inSpan ? CELL.span : CELL.plain) }
      return <span key={index} style={style}>
        <small>{index}</small>
        <strong>{value}</strong>
      </span>
    })}
  </div>
}

// The first-seen map as chips. A chip can be marked as the needed key or as the match.
function FirstMap({ first, needed = null, match = null }) {
  return <div aria-label="First-seen prefix sums" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {first.map(([sum, index]) => {
      const isNeeded = needed !== null && sum === needed
      const isMatch = match !== null && index === match
      return <span key={sum} style={{
        padding: '3px 8px', borderRadius: 4, fontFamily: 'monospace', border: '1px solid var(--border)',
        background: isNeeded ? 'var(--primary)' : 'var(--surface)',
        color: isNeeded ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: isMatch ? 700 : 400,
      }}>{sum} → {index}</span>
    })}
  </div>
}

// The span that a lookup proposes, from one index after the match up to the current index.
function spanOf(frame) {
  if (frame.matchIndex === null || frame.matchIndex === undefined) return null
  return { start: frame.matchIndex + 1, end: frame.i }
}

// Every extend frame shows one row: the number, the prefix and the sum that is looked up.
function PrefixTable({ run }) {
  const rows = run.frames.filter(frame => frame.phase === 'extend')
  return <>
    <table aria-label="Prefix sums by index">
      <thead><tr><th>index</th><th>number</th><th>prefix</th><th>prefix − k</th></tr></thead>
      <tbody>{rows.map(frame => <tr key={frame.i}>
        <td>{frame.i}</td><td>{frame.value}</td><td>{frame.prefix}</td><td>{frame.needed}</td>
      </tr>)}</tbody>
    </table>
    <p>Each row adds one number to the running total, then names the prefix to look up.</p>
  </>
}

// Each extend frame shows whether the needed prefix is already in the map.
function NeededChecks({ run }) {
  const rows = run.frames.filter(frame => frame.phase === 'extend')
  return <>
    <ol>{rows.map(frame => {
      const seen = frame.first.find(([sum]) => sum === frame.needed)
      return <li key={frame.i}>
        <p>Index {frame.i}: prefix {frame.prefix}, so look for {frame.needed}. {seen ? `It was first seen at ${seen[1]}.` : 'It has not been seen yet.'}</p>
        <FirstMap first={frame.first} needed={frame.needed} match={seen ? seen[1] : null} />
      </li>
    })}</ol>
  </>
}

// The compare frames: the candidate length against the best so far, with the proposed span marked.
function SpanCompare({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'lookup' && frame.compare)
  if (!frames.length) return <p>No earlier prefix matched for this input, so no span is compared.</p>
  return <>
    {frames.map((frame, k) => <div key={k}>
      <NumberRow nums={run.input.nums} current={frame.i} span={spanOf(frame)} label={`Span for index ${frame.i}`} />
      <p>{frame.why}</p>
      <p>Compare length {frame.compare.left.value} {frame.compare.op} best {frame.compare.right.value}: <output>{frame.compare.verdict}</output>.</p>
    </div>)}
  </>
}

// Each remember frame shows the map after the decision: a new prefix is stored, a repeat is kept.
function RememberSteps({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'remember')
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>{frame.why}</p>
    <FirstMap first={frame.first} needed={null} match={frame.i} />
  </li>)}</ol>
}

// The zero-start example: the stored index -1 is matched, so the span begins at index 0.
function ZeroStart() {
  const sample = frameSample(ZERO_START_INPUT)
  const hit = sample.frames.find(frame => frame.phase === 'lookup' && frame.matchIndex === -1)
  return <>
    <p>Input nums {JSON.stringify(sample.input.nums)} with k = {sample.input.k}.</p>
    {hit
      ? <>
          <NumberRow nums={sample.input.nums} current={hit.i} span={spanOf(hit)} label="Zero-start span" />
          <FirstMap first={hit.first} needed={hit.needed} match={hit.matchIndex} />
          <p>{hit.message}</p>
        </>
      : <p>No span from index 0 matches in this example.</p>}
    <p>Result for this example: <output>{sample.result}</output></p>
  </>
}

// One implementation step: every frame of one phase with its message.
function PhaseLog({ run, phase, text }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>{text} This step does not run for the current input.</p>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, k) => <li key={k}>
      <p>{frame.message}</p>
    </li>)}</ol>
  </>
}

// The final picture: the input, the answer, and the span that gave it.
function Outcome({ run }) {
  const frames = run.frames
  const done = frames.at(-1)
  return <>
    <NumberRow nums={run.input.nums} label="Input numbers" />
    <p>Target k = <b>{run.input.k}</b>. Result: <output>{run.result}</output>.</p>
    <p>{done.message}</p>
  </>
}

// Returns one narration item per scene. The same run supplies the frames used by the picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const active = run ?? frameSample(SAMPLE_INPUT)

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={active} />
  </>

  if (id === 'prefix-sums') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PrefixTable run={active} />
  </>

  if (id === 'needed-prefix') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NeededChecks run={active} />
  </>

  if (id === 'span-compare') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SpanCompare run={active} />
  </>

  if (id === 'remember-first') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RememberSteps run={active} />
  </>

  if (id === 'edge-zero-start') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ZeroStart />
  </>

  if (id === 'impl-start') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstMap first={active.frames[0].first} />
  </>

  if (id === 'impl-extend') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseLog run={active} phase="extend" text="Each index adds its number to the prefix:" />
  </>

  if (id === 'impl-lookup') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseLog run={active} phase="lookup" text="The lookup for each index:" />
  </>

  if (id === 'impl-remember') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseLog run={active} phase="remember" text="The store decision for each index:" />
  </>

  if (id === 'impl-done') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseLog run={active} phase="done" text="The final answer:" />
  </>

  if (id === 'chosen-result') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={active} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
