// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const SAMPLE_INPUT = '{"numbers":[1,3,4,6,9],"target":10}'

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  hidden: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it without the user's run.
export const edgeExamples = [
  { sceneId: 'edge-two-values', label: 'Only two values', input: '{"numbers":[2,7],"target":9}' },
  { sceneId: 'edge-no-pair', label: 'No pair reaches the target', input: '{"numbers":[1,2,4],"target":100}' },
  { sceneId: 'edge-duplicates', label: 'Repeated values', input: '{"numbers":[1,1,3,3],"target":2}' },
  { sceneId: 'edge-negative', label: 'Negative values', input: '{"numbers":[-5,-3,-1,2,6],"target":-4}' },
]

// Implementation scenes show the trace frames that match one kind of step.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-check': frame => frame.phase === 'loop',
  'impl-sum': frame => frame.phase === 'compare',
  'impl-match': frame => frame.phase === 'found',
  'impl-reject': frame => frame.phase === 'equal-check',
  'impl-size': frame => frame.phase === 'less-check',
  'impl-move': frame => frame.phase === 'move-left' || frame.phase === 'move-right',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Put left on the first value and right on the last value. Every pair of values lies between them.',
  'impl-check': 'The loop runs while left is before right. Once they meet, every pair has been ruled out.',
  'impl-sum': 'Add the two pointed values. This one sum is the only thing compared with the target.',
  'impl-match': 'The sum equals the target, so the two positions are returned.',
  'impl-reject': 'The sum is not the target, so this pair is rejected. The size test chooses which pointer moves.',
  'impl-size': 'The size test compares the sum with the target and picks the pointer to move.',
  'impl-move': 'Only one pointer moves one step. The other pointer keeps its value for the next sum.',
  'impl-done': 'The pointers met without a match, so the loop ends and there is no answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with a list of numbers in non-decreasing order and an integer target. The output is the 1-based positions of two different entries whose values add up to the target, with the smaller position first.',
  'expected-answer': 'The answer is the pair of positions whose values sum to the target. Positions are counted from 1. If no pair exists, the answer is null.',
  'intuition-ends-bracket': 'Because the list is sorted, the leftmost value is the smallest and the rightmost is the largest. Every other pair sits between them, so starting from both ends covers the search space without a nested loop.',
  'intuition-sum-decides': 'If the sum is too small, the left value cannot reach a larger sum with anything at or before right, so it is discarded and left moves right. If the sum is too large, the right value is discarded in the same way and right moves left.',
  'intuition-keep-other': 'Only one pointer moves, and the other keeps its value. The kept value is still a candidate for the next sum, so no valid pair is skipped.',
  'edge-two-values': 'With only two values there is one candidate pair. The loop checks it once and then the pointers meet.',
  'edge-no-pair': 'Here no pair reaches the target. The pointers keep moving until they meet, and then the answer is null.',
  'edge-duplicates': 'Equal values can both be used when they sit at different positions. The pointers treat them like any other values.',
  'edge-negative': 'Negative numbers follow the same rule. The size test works on the sum, whatever its sign.',
  'alt-brute-force': 'Check every pair of positions. This always finds an answer but takes O(n squared) sums. The sorted order lets the two-pointer walk discard one value per step instead.',
  'chosen-strategy': 'Two pointers walk toward each other, and each step discards one value. For n values the walk takes at most n steps, so the time is O(n) and the extra space is O(1).',
}

const touchingWindow = (i, left, right) => i === left || i === right ? 'pair' : i > left && i < right ? 'kept' : 'hidden'

// One row of values. The pointers are labelled L and R, and values outside the window are dimmed.
function Window({ label, numbers, left, right }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {numbers.map((value, i) => {
      const tag = [i === left ? 'L' : '', i === right ? 'R' : ''].join(' ').trim()
      return <span key={i} style={{ ...CELL_STYLE.base, ...CELL_STYLE[touchingWindow(i, left, right)] }}>
        <small>{i + 1}</small>
        <span>{value}</span>
        <small>{tag}</small>
      </span>
    })}
  </div>
}

// Plain row of values. Positions listed in marked (1-based) are highlighted.
function PlainRow({ label, numbers, marked = [] }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {numbers.map((value, i) => <span key={i} style={{ ...CELL_STYLE.base, ...(marked.includes(i + 1) ? CELL_STYLE.pair : CELL_STYLE.kept) }}>
      <small>{i + 1}</small>
      <span>{value}</span>
    </span>)}
  </div>
}

// Before and after a single pointer move. The moved pointer shows its old and new place.
function MoveStep({ frame, numbers }) {
  const s = frame.snapshot
  const after = s.moved === 'left' ? { left: s.to, right: s.right } : { left: s.left, right: s.to }
  return <>
    <Window label="Before the move" numbers={numbers} left={s.left} right={s.right} />
    <Window label="After the move" numbers={numbers} left={after.left} right={after.right} />
  </>
}

// Draws each frame of one kind. A move frame shows both positions, other frames show the pointers they hold.
function FrameList({ frames, numbers }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.phase === 'move-left' || frame.phase === 'move-right'
      ? <MoveStep frame={frame} numbers={numbers} />
      : <Window label="Pointers" numbers={numbers} left={frame.snapshot.left} right={frame.snapshot.right} />}
  </li>)}</ol>
}

// Finds the first frame matching test in the run. If the run never reaches it, uses the sample run instead.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { frame: own, numbers: run.input.numbers }
  const sample = traceFor(SAMPLE_INPUT)
  return { frame: sample.frames.find(test), numbers: sample.input.numbers }
}

// Counts the pairs a brute-force search checks before it finds the target, in the same order.
function bruteForceChecks(numbers, target) {
  let checks = 0
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      checks++
      if (numbers[i] + numbers[j] === target) return checks
    }
  }
  return checks
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const marked = sample.result ?? []
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <PlainRow label="Example values" numbers={sample.input.numbers} marked={marked} />
    <p>Result for this example: <output>{sample.result ? JSON.stringify(sample.result) : 'null'}</output></p>
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const numbers = run.input.numbers

  if (IMPLEMENTATION_FILTERS[id]) return <FrameList frames={run.frames.filter(IMPLEMENTATION_FILTERS[id])} numbers={numbers} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PlainRow label="Input values" numbers={numbers} />
    <p>Target: <output>{run.input.target}</output></p>
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PlainRow label="Answer positions" numbers={numbers} marked={run.result ?? []} />
    <p>Answer: <output>{run.result ? JSON.stringify(run.result) : 'null'}</output></p>
  </>

  if (id === 'intuition-ends-bracket') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Window label="Start pointers" numbers={numbers} left={run.frames[0].snapshot.left} right={run.frames[0].snapshot.right} />
  </>

  if (id === 'intuition-sum-decides') {
    const { frame, numbers: shown } = pickFrame(run, f => f.phase === 'less-check')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Window label="Pointers at the size test" numbers={shown} left={frame.snapshot.left} right={frame.snapshot.right} />
      <p>{frame.why}</p>
    </>
  }

  if (id === 'intuition-keep-other') {
    const { frame, numbers: shown } = pickFrame(run, f => f.phase === 'move-left')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <MoveStep frame={frame} numbers={shown} />
      <p>{frame.why}</p>
    </>
  }

  if (id === 'alt-brute-force') {
    const checks = bruteForceChecks(numbers, run.input.target)
    const sums = run.frames.filter(f => f.phase === 'compare').length
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <PlainRow label="Values for brute force" numbers={numbers} />
      <p>Brute force checks <output>{checks}</output> pairs for this input. The two-pointer walk makes <output>{sums}</output> sums.</p>
    </>
  }

  if (id === 'chosen-strategy') {
    const sums = run.frames.filter(f => f.phase === 'compare').length
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>For this input the walk made <output>{sums}</output> sums for {numbers.length} values.</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

function traceFor(input) {
  return buildTrace(parseInput(input))
}
