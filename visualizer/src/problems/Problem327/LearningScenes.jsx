// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from one authored sample run when a scene is about a fixed example.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs. These are our own numbers, not statement examples.
const SAMPLE_INPUT = { nums: [3, -1, 2], lower: 1, upper: 3 }
const SAMPLE = buildTrace(parseInput(JSON.stringify(SAMPLE_INPUT)))

export const edgeExamples = [
  { sceneId: 'edge-one-number', label: 'One number inside the range', input: '{"nums":[4],"lower":3,"upper":5}' },
  { sceneId: 'edge-nothing-in-range', label: 'Every sum is too large', input: '{"nums":[2,2],"lower":10,"upper":20}' },
  { sceneId: 'edge-equal-prefixes', label: 'Zeros make equal prefixes', input: '{"nums":[0,0],"lower":0,"upper":0}' },
]

// Implementation scenes show the trace frames that match one part of the pseudocode.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-split': frame => frame.phase === 'split',
  'impl-count': frame => frame.phase === 'count',
  'impl-merge': frame => frame.phase === 'merge',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Build the prefix sums first. S[0] is 0, and each next entry adds the next number.',
  'impl-split': 'Split the current segment at its middle. Both halves are counted and sorted before their cross pairs are counted.',
  'impl-count': 'For each left prefix, the two pointers k and j move over the sorted right half. The entries between them are the right prefixes that give a sum in range.',
  'impl-merge': 'Both halves are sorted, so a standard merge gives one sorted run for the parent level.',
  'impl-done': 'Every split has been counted and merged, so the running total is the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is an object with an array nums, and two integers lower and upper with lower at most upper. The output is how many contiguous, non-empty subarrays have a sum between lower and upper, inclusive.',
  'req-prefix-difference': 'A subarray sum is a difference of two prefix sums. The subarray from index 1 to index 2 has the sum S[3] - S[1], where S is the running total. Counting subarrays becomes counting pairs of prefix sums whose difference is in range.',
  'req-pair-order': 'Only pairs where the left prefix comes first count, because a subarray starts before it ends. Equal prefix sums at different positions are still different pairs, since they mark different endpoints.',
  'intuition-sorted-halves': 'If both halves of the prefix list are sorted, the qualifying right prefixes for each left prefix form one contiguous block. Two pointers that only move forward can find that block for every left prefix.',
  'intuition-merge-reuses-order': 'The merge step is needed for the parent level. Once the halves are merged, the parent sees a sorted segment, so the same two-pointer counting works at every level.',
  'alt-all-pairs': 'Checking every pair of prefix sums is correct, because each pair is one subarray. It takes O(n squared) time, which is too slow for long inputs, so it is only used as a reference.',
  'chosen-strategy': 'Merge sort splits the prefix sums, counts the cross pairs with two forward-moving pointers, and then merges. It runs in O(n log n) time with O(n) extra space.',
}

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  base: { minWidth: 58, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  segment: { background: 'var(--surface-muted, #f5f3ff)', color: 'var(--text)' },
  left: { borderColor: '#7c3aed' },
  right: { borderColor: '#0ea5e9' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The prefix sums of one frame. The segment being sorted is shaded, the left and right halves are
// bordered, and the pointer labels show where i, k and j point.
function PrefixStrip({ frame, label }) {
  const inSegment = index => frame.lo !== null && index >= frame.lo && index < frame.hi
  const pointer = index => {
    const names = []
    if (frame.phase === 'count' && frame.i === index) names.push('i')
    if (frame.phase === 'count' && frame.k === index) names.push('k')
    if (frame.phase === 'count' && frame.j === index) names.push('j')
    return names.join(' = ')
  }
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {frame.s.map((value, index) => {
      const seg = inSegment(index)
      const style = {
        ...CELL.base,
        ...(seg ? CELL.segment : CELL.plain),
        ...(seg && frame.mid !== null && index < frame.mid ? CELL.left : {}),
        ...(seg && frame.mid !== null && index >= frame.mid ? CELL.right : {}),
        ...(frame.phase === 'count' && frame.i === index ? CELL.hot : {}),
      }
      return <span key={index} style={style}>
        <span style={{ fontSize: '0.75em' }}>S[{index}]</span>
        <strong>{value}</strong>
        <small style={{ fontSize: '0.7em', minHeight: 12 }}>{pointer(index)}</small>
      </span>
    })}
  </div>
}

// For one left prefix, lists each right-half prefix, its difference from S[i], and whether the
// difference is in [lower, upper]. The in-range entries are exactly the ones between k and j.
function CountTable({ frame, lower, upper }) {
  if (frame.phase !== 'count' || frame.i === null) return null
  const left = frame.s[frame.i]
  const rows = range(frame.mid, frame.hi).map(index => {
    const diff = frame.s[index] - left
    return { index, value: frame.s[index], diff, ok: diff >= lower && diff <= upper }
  })
  return <table aria-label="Right prefixes checked against the left prefix" style={{ borderCollapse: 'collapse', margin: '6px 0', fontSize: '0.9em' }}>
    <thead><tr><th style={{ padding: '2px 8px', textAlign: 'left' }}>Right prefix</th><th style={{ padding: '2px 8px' }}>S[b] - S[{frame.i}]</th><th style={{ padding: '2px 8px' }}>In [{lower}, {upper}]</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.index}>
      <td style={{ padding: '2px 8px' }}>S[{row.index}] = {row.value}</td>
      <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{row.diff}</td>
      <td style={{ padding: '2px 8px' }}>{row.ok ? 'yes, counted' : 'no'}</td>
    </tr>)}</tbody>
  </table>
}

function FrameView({ frame, run }) {
  const { lower, upper } = run.input
  return <>
    <PrefixStrip frame={frame} label="Prefix sums at this step" />
    <CountTable frame={frame} lower={lower} upper={upper} />
    <p>Running count: <output>{frame.count}</output>{frame.phase === 'count' ? <> (this step adds {frame.j - frame.k})</> : null}</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <PrefixStrip frame={sample.frames[0]} label="Example prefix sums" />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

function TextOrSample({ scene }) {
  if (scene.id === 'req-prefix-difference') {
    const frame = SAMPLE.frames[0]
    return <>
      <PrefixStrip frame={frame} label="Sample prefix sums" />
      <p>For the sample nums {JSON.stringify(SAMPLE_INPUT.nums)}, S = [{frame.s.join(', ')}]. The subarray at indices 1 to 2 sums to S[3] - S[1] = {frame.s[3]} - {frame.s[1]} = {frame.s[3] - frame.s[1]}.</p>
    </>
  }
  return null
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return null
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frame = beat?.frame ?? run.frames.find(filter)
    return frame ? <FrameView frame={frame} run={run} /> : null
  }
  if (scene.id === 'input-output') return <>
    <p>Range [{run.input.lower}, {run.input.upper}] · Result for the current input: <output>{run.result}</output></p>
  </>
  if (edgeExamples.some(item => item.sceneId === scene.id)) return <EdgeExample scene={scene} />
  return <TextOrSample scene={scene} />
}
