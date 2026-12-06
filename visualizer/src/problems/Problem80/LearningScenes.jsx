// Scenes for the guided story. Every picture is drawn from the same frames the normal view steps through.
import { buildTrace, parseInput } from './algorithm'
import RemoveDuplicatesIIScene from './RemoveDuplicatesIIScene'

// Authored inputs, written for this walkthrough. Each one is tied to an edge scene.
export const edgeExamples = [
  { sceneId: 'edge-single-value', label: 'One value', input: '[4]' },
  { sceneId: 'edge-all-equal', label: 'Four equal values', input: '[4,4,4,4]' },
  { sceneId: 'edge-no-duplicates', label: 'Distinct values', input: '[1,2,3]' },
]

// Sample used when the current input never reaches a frame a scene needs (for example, no third copy).
const SAMPLE = '[2,2,2,5,5,7]'
const traceFor = text => buildTrace(parseInput(text))

// Implementation scenes show the trace frames of one phase.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-keep': frame => frame.phase === 'keep',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with write = 0, because the accepted prefix is empty.',
  'impl-scan': 'Read the next value. While write is below 2 it is always kept; otherwise it is compared with nums[write - 2].',
  'impl-keep': 'The value is not a third copy, so copy it to the write slot and advance write.',
  'impl-skip': 'The value would be a third copy, so write does not move and the value is left out.',
  'impl-done': 'Every value has been read, so the first write entries are the answer.',
}

// Narration for every scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a sorted array of integers. The output is the length k of the array after duplicates are removed in place, so that each value appears at most twice. Only the first k entries matter.',
  'expected-answer': 'The answer keeps each value at most twice, in the same sorted order. Here the first k entries are the answer and the rest of the array is ignored.',
  'req-two-copies': 'A value may appear at most twice in the answer. The table counts how many copies each value has, and how many of them are kept.',
  'req-two-back': 'The check looks two slots back in the accepted prefix, not one slot back. Two equal values may stay, so a new value is a third copy only when it is not larger than the value two slots back.',
  'edge-single-value': 'With one value there is nothing to compare, so write starts at 0 and the value is kept. The answer length is 1.',
  'edge-all-equal': 'Four equal values give only two kept copies. The first two are kept because write is below 2, and the last two are skipped as third copies.',
  'edge-no-duplicates': 'When every value is different, every comparison finds a larger value, so nothing is skipped and the array is unchanged.',
  'intuition-write-boundary': 'The write slot marks the end of the accepted prefix. Entries before write are final, and entries from write onward may be overwritten.',
  'intuition-two-back': 'The array is sorted, so equal values sit together. If the value two slots back equals the new value, the prefix already ends with two copies of it and a third copy must be skipped.',
  'alt-count-map': 'One alternative counts every value and keeps at most two copies of each. It is correct, but it needs extra space for the counts. The two-pointer version uses only the array itself.',
  'chosen-strategy': 'The two-pointer method reads each value once and writes only forward, so it takes O(n) time and O(1) extra space. It uses the sorted order, so equal values are always adjacent.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Finds the first frame matching test in the run. If the run never reaches it, uses the sample run instead.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return own
  return traceFor(SAMPLE).frames.find(test)
}

function CopiesTable({ values }) {
  const counts = new Map()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  return <table aria-label="Copies of each value">
    <thead><tr><th>value</th><th>copies</th><th>kept</th><th>skipped</th></tr></thead>
    <tbody>{[...counts].map(([value, copies]) => <tr key={value}>
      <td>{value}</td><td>{copies}</td><td>{Math.min(copies, 2)}</td><td>{Math.max(0, copies - 2)}</td>
    </tr>)}</tbody>
  </table>
}

function Compare({ frame }) {
  if (!frame?.compare) return <p>This value is kept without a comparison, because write is below 2.</p>
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison">
    {left.label} = <output>{left.value}</output> and {right.label} = <output>{right.value}</output>,
    so {left.value} {op} {right.value} is checked. {verdict}
  </p>
}

function Result({ run }) {
  const { k, prefix } = run.result
  return <p>Result for the current input: k = <output>{k}</output>, first k values <output>{prefix.join(', ') || '(none)'}</output>.</p>
}

function EdgeExample({ sceneId }) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  if (!example) return null
  const sample = traceFor(example.input)
  const done = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: nums = <code>{example.input}</code></p>
    <RemoveDuplicatesIIScene run={sample} step={done} />
    <p>k = <output>{sample.result.k}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <RemoveDuplicatesIIScene run={run} step={frame} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Input for the current run: <code>{JSON.stringify(run.input)}</code></p>
    <Result run={run} />
  </>

  if (id === 'expected-answer') {
    const done = pickFrame(run, frame => frame.phase === 'done')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <RemoveDuplicatesIIScene run={run} step={done} />
    </>
  }

  if (id === 'req-two-copies') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CopiesTable values={[3, 3, 3, 3, 8]} />
  </>

  if (id === 'req-two-back') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Compare frame={pickFrame(run, frame => frame.phase === 'scan' && frame.compare)} />
  </>

  if (id === 'intuition-write-boundary') {
    const keep = pickFrame(run, frame => frame.phase === 'keep')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <RemoveDuplicatesIIScene run={run} step={keep} />
    </>
  }

  if (id === 'intuition-two-back') {
    const frame = pickFrame(run, frame => frame.phase === 'scan' && frame.compare)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <RemoveDuplicatesIIScene run={run} step={frame} />
      <Compare frame={frame} />
    </>
  }

  if (id === 'alt-count-map') {
    const sample = traceFor(SAMPLE)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <CopiesTable values={sample.input} />
      <p>Keeping at most two of each gives <output>{sample.result.prefix.join(', ')}</output>, the same answer as the two-pointer method.</p>
    </>
  }

  if (id === 'chosen-strategy') {
    const keeps = run.frames.filter(frame => frame.phase === 'keep').length
    const skips = run.frames.filter(frame => frame.phase === 'skip').length
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>This input: {keeps} values kept and {skips} skipped, with one read per value.</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
