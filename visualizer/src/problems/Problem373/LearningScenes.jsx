// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from an authored sample run when the walkthrough input does not reach a scene.
import { buildTrace, parseInput } from './algorithm.js'

const GRID_LIMIT = 12

// Authored sample inputs (nums1 ; nums2 ; k). Each is tied to the scene that shows it.
export const edgeExamples = [
  { sceneId: 'edge-one-each', label: 'One element each, k larger than the pair count', input: '2 ; 5 ; 10' },
  { sceneId: 'edge-equal-sums', label: 'Equal sums from different index pairs', input: '1,2 ; 1,1 ; 3' },
  { sceneId: 'edge-stop-at-k', label: 'Stop as soon as k pairs are emitted', input: '1,50,60 ; 2,3 ; 1' },
]

const SAMPLE_INPUT = '1,4,8 ; 3,5,9 ; 4'

// Implementation scenes show the trace frames of one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-seed': frame => frame.phase === 'seed' || frame.phase === 'heapify',
  'impl-pop': frame => frame.phase === 'pop',
  'impl-emit': frame => frame.phase === 'emit',
  'impl-push': frame => frame.phase === 'push',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-seed': 'Seed the heap with the first pair of each nums1 row, using nums2[0] as the partner. Only min(k, length of nums1) rows are seeded.',
  'impl-pop': 'Pop the candidate with the smallest sum from the heap. Ties are broken by row, then by column.',
  'impl-emit': 'Append the popped pair to the result. The pair is final because no unseen pair can be smaller.',
  'impl-push': 'Advance only the popped row by one column and push that new candidate, if the row has another column.',
  'impl-done': 'The loop ends when k pairs are emitted or the heap is empty. The result holds the pairs found so far.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is two sorted lists of integers and a number k. The output is k pairs, each with one value from the first list and one from the second, whose sums are the smallest possible. The pairs are returned in order of increasing sum.',
  'expected-answer': 'The answer is the k smallest sums over all pairs in the grid of nums1 rows and nums2 columns. Each pair is returned as the two values, not as the indices. If fewer than k pairs exist, every pair is returned.',
  'req-sorted-rows': 'Both lists are sorted, so along any row the sums grow to the right, and down any column they grow downwards. The smallest pair in row i is always column 0. The next smallest pair in that row is always column 1, and so on.',
  'req-pop-order': 'The heap always knows the smallest candidate among the row fronts. Taking that candidate is safe, because every pair not yet seen lies in a row whose front is at least as large. Ties do not change the sums, so any consistent tie-break works.',
  'edge-one-each': 'With one value in each list there is only one pair, so the answer has at most one entry even when k is 10. The loop stops because the heap runs empty, not because k was reached. This checks that the code does not invent pairs.',
  'edge-equal-sums': 'Here two different index pairs have the same sum. Both pairs are real and both are returned, because the problem asks for pairs, not for distinct sums. The tie-break on row and column makes the order repeatable.',
  'edge-stop-at-k': 'With k equal to 1, the first pop is the answer and the loop stops at once. The heap still holds other candidates, but they are never used. This is why the loop checks the result length before every pop.',
  'intuition-one-column-per-row': 'Only one column per row needs to be in the heap at any time. The column after the one just used is queued only when its row is popped. Without this, the heap would hold all n times m pairs at once.',
  'intuition-advance-same-row': 'After popping row i, only row i moves forward. Other rows keep their current candidate. Each pair is therefore queued exactly once, and no pair can be returned twice.',
  'alt-all-pairs-sort': 'A simple method builds all n times m sums, sorts them, and takes the first k. That is correct, but it needs O(n m log(n m)) time and O(n m) space. With lists of 10^5 values, that is far too much work.',
  'chosen-strategy': 'The heap keeps at most min(k, n) candidates. Each step does one pop and at most one push, so the work is O(k log(min(k, n))) after seeding. This is much smaller than sorting every pair.',
}

const frameStep = (scene, frame) => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame })

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) return run.frames.filter(filter).map(frame => frameStep(scene, frame))
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const sampleRun = text => {
  const parsed = parseInput(text)
  return { input: parsed, ...buildTrace(parsed) }
}

const cell = { padding: '4px 6px', border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'monospace', fontSize: 12 }
const chip = { padding: '4px 8px', borderRadius: 4, fontFamily: 'monospace', fontSize: 12, border: '1px solid var(--border)', background: 'var(--surface2)' }

// Pair-sum grid: rows are nums1, columns are nums2. Shows the current cell, heap members and emitted pairs.
function SumGrid({ nums1, nums2, step }) {
  if (nums1.length > GRID_LIMIT || nums2.length > GRID_LIMIT) {
    return <p><small>Grid hidden for arrays longer than {GRID_LIMIT} values. The heap and result below are still exact.</small></p>
  }
  const inHeap = (i, j) => step.heap.some(entry => entry.i === i && entry.j === j)
  const emitted = (i, j) => step.emitted.some(([ei, ej]) => ei === i && ej === j)
  return <section aria-label="Pair sum grid">
    <table style={{ borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={cell} />
          {nums2.map((value, j) => <th key={j} style={{ ...cell, background: step.highlightJ === j ? '#fef3c7' : undefined }}>{value}</th>)}
        </tr>
      </thead>
      <tbody>
        {nums1.map((rowValue, i) => <tr key={i}>
          <th style={{ ...cell, background: step.highlightI === i ? '#fef3c7' : undefined }}>{rowValue}</th>
          {nums2.map((colValue, j) => {
            const current = step.highlightI === i && step.highlightJ === j
            const background = current ? '#fbbf24' : emitted(i, j) ? '#bbf7d0' : inHeap(i, j) ? '#bfdbfe' : 'var(--surface)'
            return <td key={j} style={{ ...cell, background, fontWeight: current ? 700 : 400 }}
              aria-label={`row ${i} column ${j} sum ${rowValue + colValue}${inHeap(i, j) ? ' in heap' : ''}${emitted(i, j) ? ' emitted' : ''}`}>
              {rowValue + colValue}
            </td>
          })}
        </tr>)}
      </tbody>
    </table>
    <div style={{ display: 'flex', gap: 12, fontSize: 11, marginTop: 6 }}>
      <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#bfdbfe' }} /> in heap</span>
      <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#bbf7d0' }} /> emitted</span>
      <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#fbbf24' }} /> current</span>
    </div>
  </section>
}

function HeapChips({ heap }) {
  if (!heap.length) return <small>Heap is empty.</small>
  return <div aria-label="Min-heap" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {heap.map((entry, index) => <span key={`${entry.i}-${entry.j}`} style={{
      ...chip, border: `2px solid ${index === 0 ? '#2563eb' : 'var(--border)'}`, background: index === 0 ? '#dbeafe' : 'var(--surface2)',
    }}>{entry.sum} (i={entry.i}, j={entry.j}){index === 0 ? ' top' : ''}</span>)}
  </div>
}

function ResultChips({ result }) {
  if (!result.length) return <small>No pairs yet.</small>
  return <div aria-label="Result pairs" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {result.map(([a, b], index) => <span key={index} style={{ ...chip, fontWeight: 700, border: '1px solid #86efac', background: '#f0fdf4' }}>[{a}, {b}] = {a + b}</span>)}
  </div>
}

// Shows the frame's own comparison, when the frame has one (pop frames compare the two smallest sums).
function Compare({ compare }) {
  if (!compare) return null
  return <p><small>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}. {compare.verdict}</small></p>
}

function FrameView({ run, frame }) {
  const nums1 = run.input.nums1
  const nums2 = run.input.nums2
  return <>
    <p>{frame.message}</p>
    <SumGrid nums1={nums1} nums2={nums2} step={frame} />
    <h4 style={{ margin: '8px 0 4px', fontSize: 13 }}>Min-heap (sum, row i, column j)</h4>
    <HeapChips heap={frame.heap} />
    <Compare compare={frame.compare} />
    <h4 style={{ margin: '8px 0 4px', fontSize: 13 }}>Result so far ({frame.result.length} of {frame.k})</h4>
    <ResultChips result={frame.result} />
  </>
}

// Shows the input and the pairs returned for the walkthrough run.
function OutcomeView({ run }) {
  return <>
    <p>Input: nums1 = [{run.input.nums1.join(', ')}], nums2 = [{run.input.nums2.join(', ')}], k = {run.input.k}.</p>
    <p>Result for the current input:</p>
    <ResultChips result={run.result} />
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = sampleRun(example.input)
  const finalFrame = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <p>Sample input: <code>{example.input}</code></p>
    <SumGrid nums1={sample.input.nums1} nums2={sample.input.nums2} step={finalFrame} />
    <p>Pairs returned: <output>{sample.result.map(([a, b]) => `[${a}, ${b}]`).join(' ') || 'none'}</output> ({sample.result.length} of {sample.input.k} requested).</p>
  </section>
}

// Order in which the walkthrough run pops candidates (the sample run is used when the run has no frames).
function PopOrder({ run }) {
  const sample = run.frames.length ? run : sampleRun(SAMPLE_INPUT)
  const pops = sample.frames.filter(frame => frame.phase === 'pop')
  return <ol>{pops.map((frame, index) => <li key={index}>{frame.popped ? `sum ${frame.popped.sum} at row ${frame.popped.i}, column ${frame.popped.j}` : frame.message}</li>)}</ol>
}

// Grid of the walkthrough input at its first frame, so the row structure is visible.
function RowsFirst({ run }) {
  const sample = run.frames.length ? run : sampleRun(SAMPLE_INPUT)
  const first = sample.frames[0]
  return <SumGrid nums1={sample.input.nums1} nums2={sample.input.nums2} step={first} />
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}><FrameView run={run} frame={frame} /></li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <OutcomeView run={run} />
  </>

  if (id === 'req-sorted-rows') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RowsFirst run={run} />
  </>

  if (id === 'req-pop-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PopOrder run={run} />
  </>

  if (id === 'intuition-one-column-per-row' || id === 'intuition-advance-same-row') {
    const sample = run.frames.length ? run : sampleRun(SAMPLE_INPUT)
    const push = sample.frames.find(frame => frame.phase === 'push')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {push ? <FrameView run={sample} frame={push} /> : <p>No row advances for this input.</p>}
    </>
  }

  if (SCENE_TEXT[id]) return <p>{SCENE_TEXT[id]}</p>
  return null
}
