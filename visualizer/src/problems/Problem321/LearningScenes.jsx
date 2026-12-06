// Scenes for the guided story of Problem 321. Every picture is drawn from the same run the walkthrough uses.
import { takeFromFirst } from './algorithm.js'

// Stage and scene ids for the guided tutorial. Scenes with a frame phase get one beat per matching trace frame.
export const guidedStages = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    { id: 'input-output', title: 'Input and output' },
    { id: 'expected-answer', title: 'Expected answer' },
  ] },
  { id: 'splits', label: 'Splits', title: 'Choose how many digits come from each array', scenes: [
    { id: 'split-range', title: 'Every valid split' },
    { id: 'split-pick', title: 'Largest subsequence of each side' },
  ] },
  { id: 'merge', label: 'Merge', title: 'Merge the two picks', scenes: [
    { id: 'merge-rule', title: 'Take from the larger suffix' },
  ] },
  { id: 'compare', label: 'Compare', title: 'Keep the best candidate', scenes: [
    { id: 'compare-best', title: 'Compare with the best so far' },
  ] },
  { id: 'finish', label: 'Finish', title: 'Read the answer', scenes: [
    { id: 'done', title: 'Maximum number' },
  ] },
]

const SCENE_TEXT = {
  'input-output': 'The input is two arrays of digits, nums1 and nums2, and a length k. The output is the largest k-digit number that uses digits from both arrays, keeping each array in its original order.',
  'expected-answer': 'The answer has exactly k digits. Digits from nums1 keep their relative order, and digits from nums2 keep theirs too. Among all such numbers, the largest one is returned.',
  'split-range': 'Decide how many digits come from nums1. The number taken from nums2 is then k minus that count. Only splits where both counts fit inside their arrays are valid.',
  'split-pick': 'For one split, the largest subsequence of each array with the required length is found with a monotonic stack. A digit pops smaller digits from the stack while enough digits remain to fill the length.',
  'merge-rule': 'The two picks are merged greedily. At each step the next digit comes from the side whose remaining suffix is lexicographically larger. When one suffix is a prefix of the other, the longer one is compared further.',
  'compare-best': 'The merged candidate is compared with the best answer found so far. It replaces the best only when it is larger. The first candidate always becomes the best.',
  done: 'Every split has been checked. The largest merged candidate is the answer.',
}

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

const DIGIT = {
  base: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 28, height: 28, padding: '0 4px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700 },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  picked: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  dropped: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.4, textDecoration: 'line-through' },
  src1: { background: '#bfdbfe', color: '#1e3a8a' },
  src2: { background: '#fde68a', color: '#78350f' },
  cursor: { outline: '2px solid var(--primary)', outlineOffset: 1 },
}

function Digits({ label, cells }) {
  if (!cells.length) return <p><em>nothing to show</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...DIGIT.base, ...DIGIT[cell.state], ...(cell.cursor ? DIGIT.cursor : null) }} title={cell.title}>
      {cell.digit}
    </span>)}
  </div>
}

function Row({ label, children }) {
  return <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
    <strong style={{ minWidth: 80 }}>{label}</strong>{children}
  </div>
}

// Input arrays with their indexes. Used by the first scenes.
function SourceArrays({ run }) {
  return <section aria-label="Source arrays" style={{ margin: '6px 0' }}>
    <Row label="nums1"><Digits label="nums1 digits" cells={run.input.nums1.map(digit => ({ digit, state: 'kept' }))} /></Row>
    <Row label="nums2"><Digits label="nums2 digits" cells={run.input.nums2.map(digit => ({ digit, state: 'kept' }))} /></Row>
    <p>k = {run.input.k}</p>
  </section>
}

// Shows every split, the one this frame uses highlighted, with counts that stay inside the arrays.
function SplitRange({ frame, run }) {
  const { nums1, nums2, k } = run.input
  const start = Math.max(0, k - nums2.length)
  const end = Math.min(k, nums1.length)
  const splits = range(start, end + 1)
  return <>
    <SourceArrays run={run} />
    <p>Valid values of take1 run from <output>{start}</output> to <output>{end}</output>, so there are {splits.length} splits to try.</p>
    <Digits label="Splits" cells={splits.map(take1 => ({ digit: `${take1}/${k - take1}`, state: 'kept', title: `${take1} from nums1, ${k - take1} from nums2` }))} />
    {frame && <p>{frame.message}</p>}
  </>
}

// Replays the monotonic stack event by event. Popped digits are struck through, and the final picks are highlighted.
function PickReplay({ label, nums, events, picked }) {
  const stack = []
  for (const event of events) {
    if (event.action === 'push') stack.push(event.index)
    else stack.pop()
  }
  // The stack keeps the first picked.length entries, which are the digits this split takes.
  const pickedIndexes = new Set(stack.slice(0, picked.length))
  const cells = nums.map((digit, index) => ({
    digit,
    state: pickedIndexes.has(index) ? 'picked' : 'dropped',
    title: `${label} index ${index}`,
  }))
  const lines = events.map(event => event.action === 'push'
    ? `push ${event.digit}`
    : `pop ${event.popped}, because ${event.digit} is larger and more digits can be dropped`)
  return <section aria-label={`${label} stack replay`}>
    <Row label={label}><Digits label={`${label} digits`} cells={cells} /></Row>
    <ol style={{ margin: '4px 0' }}>{lines.map((line, k) => <li key={k}>{line}</li>)}</ol>
    <p>Result: <output>{picked.join('') || 'empty'}</output></p>
  </section>
}

function SplitPick({ frame, run }) {
  return <>
    <p>{frame.message}</p>
    <PickReplay label="nums1" nums={run.input.nums1} events={frame.pick1} picked={frame.chosen1} />
    <PickReplay label="nums2" nums={run.input.nums2} events={frame.pick2} picked={frame.chosen2} />
  </>
}

// For each merged digit, shows the two remaining suffixes and which side the rule picks.
function MergeRule({ frame }) {
  const a = frame.chosen1
  const b = frame.chosen2
  const steps = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    const fromFirst = takeFromFirst(a, i, b, j)
    steps.push({ i, j, fromFirst, digit: fromFirst ? a[i] : b[j] })
    if (fromFirst) i += 1
    else j += 1
  }
  return <>
    <p>{frame.message}</p>
    <Row label="pick 1"><Digits label="pick from nums1" cells={a.map(digit => ({ digit, state: 'src1' }))} /></Row>
    <Row label="pick 2"><Digits label="pick from nums2" cells={b.map(digit => ({ digit, state: 'src2' }))} /></Row>
    <ol style={{ margin: '4px 0' }}>{steps.map((step, k) => <li key={k}>
      <span>suffix {a.slice(step.i).join('') || 'empty'} vs {b.slice(step.j).join('') || 'empty'}: take {step.digit} from {step.fromFirst ? 'nums1' : 'nums2'}</span>
    </li>)}</ol>
    <Digits label="Merged candidate" cells={frame.candidate.map((digit, index) => ({ digit, state: frame.sources[index] === 1 ? 'src1' : 'src2' }))} />
    <p>Blue digits come from nums1 and amber digits come from nums2.</p>
  </>
}

function CompareBest({ frame }) {
  const { compare } = frame
  return <>
    <p>{frame.message}</p>
    {compare
      ? <p><output>{compare.left.label} {compare.left.value}</output> {compare.op} <output>{compare.right.label} {compare.right.value}</output>: {compare.verdict}.</p>
      : <p>{frame.message}</p>}
  </>
}

function Finish({ run }) {
  return <>
    <p>The maximum number is <output>{run.result.length ? run.result.join('') : 'empty'}</output>.</p>
  </>
}

// Each beat is one trace frame (or the whole text for a text-only scene). The beat carries its frame for the visual.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const frameTest = FRAME_FOR_SCENE[scene.id]
  if (frameTest) {
    const frames = run.frames.filter(frameTest)
    return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

const FRAME_FOR_SCENE = {
  'split-range': frame => frame.phase === 'init',
  'split-pick': frame => frame.phase === 'choose',
  'merge-rule': frame => frame.phase === 'merge',
  'compare-best': frame => frame.phase === 'compare',
  done: frame => frame.phase === 'done',
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? null
  const id = scene.id
  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SourceArrays run={run} />
    {id === 'expected-answer' && <Finish run={run} />}
  </>
  if (id === 'split-range') return <SplitRange frame={frame} run={run} />
  if (id === 'split-pick' && frame) return <SplitPick frame={frame} run={run} />
  if (id === 'merge-rule' && frame) return <MergeRule frame={frame} />
  if (id === 'compare-best' && frame) return <CompareBest frame={frame} />
  if (id === 'done') return <>
    <p>{SCENE_TEXT.done}</p>
    <Finish run={run} />
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
