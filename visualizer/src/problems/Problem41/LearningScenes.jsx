// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses:
// the array snapshot, the active index i and the swap target j come from each trace frame.

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'place',
  'impl-check': frame => frame.phase === 'check',
  'impl-swap': frame => frame.phase === 'swap' || frame.phase === 'swapped',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-found': frame => frame.phase === 'found',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Read n, the length of the array. Nothing has moved yet, so this frame shows the array as given.',
  'impl-visit': 'The outer loop visits index i. The value at i is the only one considered before the loop moves on.',
  'impl-check': 'The while condition asks two questions: is the value between 1 and n, and is its home slot not already holding it? Both must be true for a swap.',
  'impl-swap': 'The value is exchanged with the cell at its home index. Afterwards the value sits in its own slot, and the value that came back to index i is checked again.',
  'impl-scan': 'The second loop reads each index in order and compares nums[i] with i + 1. The first slot that breaks the pattern gives the answer.',
  'impl-found': 'This index holds the wrong value, so i + 1 is the smallest positive integer that is missing.',
  'impl-done': 'Every slot 1..n holds its own value, so the answer is n + 1.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of integers. The output is the smallest positive integer that does not appear in the array. The array may hold zero, negative values and values larger than its length, and those values are simply ignored by the search.',
  'req-home-slot': 'A value from 1 to n has a home slot at index value - 1. Values outside 1..n have no home slot, so they can never be placed and they are left where they are.',
  'intuition-array-as-hash': 'The array itself can act as a hash table. If value v is in the array, slot v - 1 is the place to remember it. Placing every value at its home slot needs no extra memory.',
  'chosen-strategy': 'The cyclic placement method swaps each value into its home slot, so each swap puts at least one value in its final place. Each value is moved at most once after it is home, so the whole run takes O(n) time with O(1) extra space.',
}

// A small authored array, independent of the problem statement, used when the run does not show a case.
const SAMPLE = [4, -2, 1, 9]

export function traceFor(values) {
  return buildTraceFromParts(values)
}

// Build a trace with the same rules as algorithm.js, so the scenes can show a sample when the run has no case.
function buildTraceFromParts(values) {
  const nums = [...values]
  const n = nums.length
  const frames = []
  let answer = null
  const push = fields => frames.push({ i: -1, j: -1, phase: 'init', compare: null, ...fields, arr: [...nums], answer })
  push({ activeLine: 2, message: `n = ${n}.` })
  for (let i = 0; i < n; i++) {
    push({ phase: 'place', i, message: `Visit index ${i}: value ${nums[i]}.` })
    for (;;) {
      const holds = nums[i] >= 1 && nums[i] <= n
      const movable = holds && nums[nums[i] - 1] !== nums[i]
      push({ phase: 'check', i, message: movable ? `Move ${nums[i]} home.` : `Stop at index ${i}.` })
      if (!movable) break
      const j = nums[i] - 1
      push({ phase: 'swap', i, j, message: `Swap nums[${i}] with nums[${j}].` })
      ;[nums[i], nums[j]] = [nums[j], nums[i]]
      push({ phase: 'swapped', i, j, message: `After the swap, index ${j} holds ${nums[j]}.` })
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) {
      answer = i + 1
      push({ phase: 'found', i, message: `The answer is ${answer}.` })
      return { input: [...values], result: answer, frames }
    }
  }
  answer = n + 1
  push({ phase: 'done', message: `The answer is ${answer}.` })
  return { input: [...values], result: answer, frames }
}

const CELL = {
  base: { minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: '#fbbf24', borderColor: '#b45309', color: '#0f172a', fontWeight: 700 },
  target: { background: '#dbeafe', borderColor: '#0ea5e9', color: '#0f172a', fontWeight: 700 },
  home: { background: '#dcfce7', borderColor: '#22c55e', color: '#0f172a' },
  outside: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.55 },
}

// The array with each index shown below its value. The active index and swap target are highlighted.
function ArrayCells({ arr, i = -1, j = -1, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((value, index) => {
      const home = value === index + 1
      const outside = value < 1 || value > arr.length
      const style = index === i ? CELL.current : index === j ? CELL.target : home ? CELL.home : outside ? CELL.outside : CELL.plain
      return <span key={index} style={{ ...CELL.base, ...style }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// The home slots 1..n. A slot is home when its own value sits at index slot - 1.
function HomeSlots({ arr }) {
  return <div aria-label="Home slots" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((_, k) => {
      const slot = k + 1
      const home = arr[k] === slot
      const here = arr.includes(slot)
      const style = home ? CELL.home : here ? CELL.target : CELL.plain
      return <span key={slot} style={{ ...CELL.base, ...style }}>
        <span>{slot}</span>
        <small style={{ fontSize: '0.7em' }}>{home ? 'home' : here ? 'elsewhere' : 'missing'}</small>
      </span>
    })}
  </div>
}

function Outcome({ run }) {
  return <>
    <ArrayCells arr={run.input} label="Input array" />
    <p>Answer for the current input: <output>{run.result}</output></p>
  </>
}

function SampleOutcome() {
  const sample = traceFor(SAMPLE)
  return <>
    <ArrayCells arr={sample.input} label="Sample array" />
    <p>Sample answer: <output>{sample.result}</output>. Values outside 1..{SAMPLE.length} are ignored when they have no home.</p>
  </>
}

function HomeSlotDemo() {
  const sample = traceFor(SAMPLE)
  return <>
    <ArrayCells arr={sample.input} label="Sample array" />
    <HomeSlots arr={sample.input} />
    <p>Slot 1 is elsewhere, because its value 1 sits at index 2. Slot 2 is missing, so 2 is the answer. Values -2 and 9 have no home slot, so they stay where they are.</p>
  </>
}

// One scene per implementation decision. Each frame of that kind from the run becomes one step.
function ImplementationFrames({ id, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <ArrayCells arr={frame.arr} i={frame.i} j={frame.j} label="Array at this step" />
    {frame.compare && <p>{frame.compare.left.label}: {String(frame.compare.left.value)} {frame.compare.op} {frame.compare.right.label}: {String(frame.compare.right.value)}</p>}
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <ImplementationFrames id={id} run={run} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-home-slot') return <>
    <p>{SCENE_TEXT[id]}</p>
    <HomeSlotDemo />
  </>

  if (id === 'intuition-array-as-hash') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleOutcome />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return null
}
