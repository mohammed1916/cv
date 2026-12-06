// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-strict', 'req-triplet-meaning', 'edge-short', 'edge-equal', 'edge-falling', 'edge-late-find'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-two-candidates', 'intuition-second-meaning', 'intuition-stop-early'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-brute-force', 'alt-prefix-suffix'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-compare', 'impl-update', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-short': { label: 'Only two values', nums: [9, 4] },
  'edge-equal': { label: 'Equal values never form an increase', nums: [6, 6, 6, 6] },
  'edge-falling': { label: 'Values that only fall', nums: [7, 5, 4, 2, 1] },
  'edge-late-find': { label: 'The triple completes at the end', nums: [8, 3, 5, 1, 4, 2, 6] },
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-compare': frame => frame.phase === 'loop',
  'impl-update': frame => frame.phase === 'update',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with first and second at +∞. Neither candidate is set, so the first value will become first.',
  'impl-compare': 'For each value x, compare it with first, then with second. Only a value above second can finish an increase.',
  'impl-update': 'If x is no larger than first, it becomes first. Otherwise, if x is no larger than second, it becomes second. Each update keeps the candidate as small as it can be.',
  'impl-finish': 'If x is above second, return True. If the loop ends without that, return False.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is an array of integers. The output is True when there are three positions i < j < k with nums[i] < nums[j] < nums[k], and False otherwise. Each comparison must be strict, so equal values never count as a step up.',
  'expected-answer': 'The answer is True as soon as some value is above a value that already has a smaller value before it. If the scan finishes without finding such a value, no increasing triple exists and the answer is False.',
  'req-strict': 'Three positions are needed, in increasing order, and the values must rise strictly from left to right. Equal values do not rise, so two equal numbers can never be the start and middle of a triple. The pairs below show which steps are allowed.',
  'req-triplet-meaning': 'A triple is any three positions i < j < k, not necessary neighbours. The values at those positions must go up at each step. The highlighted cells show one such triple in this sample array.',
  'edge-short': 'With fewer than three values there is no room for three positions. The scan still runs, but no value can ever be above a second candidate that has a smaller value before it. The answer is False.',
  'edge-equal': 'Every value here is equal, so no value is strictly above any other. The candidates keep taking the same value, and the scan never finds a value above second. The answer is False.',
  'edge-falling': 'Each value is smaller than the one before it, so first keeps falling and second is never set. No value ever has a smaller value before it, so nothing can complete a triple. The answer is False.',
  'edge-late-find': 'The candidates change several times before the last value. The final value 6 is above second, which was set by 2 after a smaller 1 had come before it. The scan returns True at the last position.',
  'intuition-two-candidates': 'Keep two numbers. first is the smallest value seen so far. second is the smallest value that has a smaller value before it. Any later value above second has a smaller value before the second, and that gives three positions in increasing order.',
  'intuition-second-meaning': 'A value that becomes second has a smaller value before it, so it is at least the middle of a possible triple. A smaller second is easier to beat later. The most recent update below is one example of this rule.',
  'intuition-stop-early': 'Once a value is above second, the triple is complete and no more scanning is needed. If the scan ends first, second never met a value above it, and the answer is False. The final state below shows which case happened.',
  'alt-brute-force': 'Check every triple of positions. With n values there are n × (n − 1) × (n − 2) / 6 triples, so this takes O(n cubed) time. It is correct but too slow for long arrays.',
  'alt-prefix-suffix': 'For each middle position j, record the smallest value to its left and the largest value to its right. If a middle value sits above the first and below the second, the triple exists. This takes O(n) time but uses O(n) extra space.',
  'chosen-strategy': 'The two-candidate scan makes one pass and keeps only two numbers. It needs O(n) time and O(1) extra space, and it returns the same answer as the triple check. That is why the code uses it.',
}

// Small helpers. Marks are keyed by array position and may carry several labels.
const FIRST = '#38bdf8'
const SECOND = '#a78bfa'
const FOUND = '#22c55e'

const fmt = value => (value === Infinity ? '∞' : String(value))

const addMark = (marks, index, label, color) => {
  const mark = marks[index] ?? { labels: [], color: undefined }
  mark.labels.push(label)
  if (color) mark.color = color
  marks[index] = mark
}

const traceFor = text => buildTrace(parseInput(text))

// One row of boxes. Each box can carry a label above it and a border colour for the candidate it stands for.
function ValueRow({ label, nums, marks = {} }) {
  return <div role="list" aria-label={label} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const mark = marks[index]
      const border = mark?.color ?? 'var(--border)'
      return <div key={index} role="listitem" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 44 }}>
        <small style={{ minHeight: 14, color: 'var(--text-muted)', fontWeight: 700 }}>{mark ? mark.labels.join(' / ') : ''}</small>
        <span style={{ minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6, border: `2px solid ${border}`, background: 'var(--surface)', color: 'var(--text)' }}>{value}</span>
        <small style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{index}</small>
      </div>
    })}
  </div>
}

// The comparison this frame makes, written out with its verdict.
function CompareLine({ compare }) {
  if (!compare) return null
  return <p>Compare <output>{compare.left.label} = {compare.left.value}</output> with <output>{compare.right.label} = {fmt(compare.right.value)}</output>: {compare.verdict}</p>
}

// The array with the current value and both candidates marked, taken from one frame.
function CandidateBoard({ nums, frame }) {
  const marks = {}
  if (frame.index >= 0) addMark(marks, frame.index, 'x')
  if (frame.firstIndex >= 0) addMark(marks, frame.firstIndex, 'first', FIRST)
  if (frame.secondIndex >= 0) addMark(marks, frame.secondIndex, 'second', SECOND)
  return <>
    <p>first = <output>{fmt(frame.first)}</output>, second = <output>{fmt(frame.second)}</output></p>
    <ValueRow label="Values with candidates" nums={nums} marks={marks} />
    <CompareLine compare={frame.compare} />
  </>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  const marks = {}
  if (last.firstIndex >= 0) addMark(marks, last.firstIndex, 'first', FIRST)
  if (last.secondIndex >= 0) addMark(marks, last.secondIndex, 'second', SECOND)
  return <>
    <ValueRow label="Input values" nums={run.input.nums} marks={marks} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

function EdgeScene({ id }) {
  const example = EDGE_EXAMPLES[id]
  if (!example) return null
  const sample = traceFor(JSON.stringify(example.nums))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <CandidateBoard nums={sample.input.nums} frame={last} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

// Pairs of the sample [4, 4, 5] and whether each pair can be the first two steps of a triple.
function StrictPairs() {
  const nums = [4, 4, 5]
  const pairs = []
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const op = nums[i] < nums[j] ? '<' : nums[i] === nums[j] ? '=' : '>'
      pairs.push({ i, j, op })
    }
  }
  return <>
    <ValueRow label="Sample values" nums={nums} />
    <ul>{pairs.map(({ i, j, op }) => <li key={`${i}-${j}`}>
      nums[{i}] {op} nums[{j}]: {op === '<' ? 'a strict step up, so it can start a triple' : 'not a strict step up, so it cannot be the first two of a triple'}
    </li>)}</ul>
  </>
}

// Finds the first increasing triple of positions in a sample and marks it.
function TripleExample() {
  const nums = [2, 5, 3, 7]
  let found = null
  for (let i = 0; i < nums.length && !found; i++) {
    for (let j = i + 1; j < nums.length && !found; j++) {
      for (let k = j + 1; k < nums.length && !found; k++) {
        if (nums[i] < nums[j] && nums[j] < nums[k]) found = [i, j, k]
      }
    }
  }
  const marks = {}
  if (found) {
    addMark(marks, found[0], 'i', FIRST)
    addMark(marks, found[1], 'j', SECOND)
    addMark(marks, found[2], 'k', FOUND)
  }
  return <>
    <ValueRow label="Sample triple" nums={nums} marks={marks} />
    {found && <p>Positions {found[0]}, {found[1]} and {found[2]} hold {nums[found[0]]} &lt; {nums[found[1]]} &lt; {nums[found[2]]}.</p>}
  </>
}

// The latest frame in which a candidate changed, so the two candidates are visible.
function LatestCandidates({ run }) {
  const frame = [...run.frames].reverse().find(item => item.phase === 'update') ?? run.frames[0]
  return <CandidateBoard nums={run.input.nums} frame={frame} />
}

// Smallest value to the left (inclusive) and largest value to the right (inclusive) for every position.
function prefixMin(nums) {
  let low = Infinity
  return nums.map(value => (low = Math.min(low, value)))
}

function suffixMax(nums) {
  let high = -Infinity
  const out = []
  for (let i = nums.length - 1; i >= 0; i--) {
    high = Math.max(high, nums[i])
    out[i] = high
  }
  return out
}

function PrefixSuffix() {
  const nums = [2, 6, 4, 9, 3]
  const low = prefixMin(nums)
  const high = suffixMax(nums)
  const middles = []
  for (let j = 1; j + 1 < nums.length; j++) {
    if (low[j - 1] < nums[j] && nums[j] < high[j + 1]) middles.push(j)
  }
  const marks = {}
  middles.forEach(j => addMark(marks, j, 'middle', SECOND))
  return <>
    <ValueRow label="Sample values" nums={nums} marks={marks} />
    <ValueRow label="Smallest so far" nums={low} />
    <ValueRow label="Largest from here on" nums={high} />
    <p>{middles.length
      ? <>Position {middles[0]} works: the smallest value before it is {low[middles[0] - 1]}, and the largest after it is {high[middles[0] + 1]}.</>
      : <>No position has a smaller value before it and a larger value after it, so there is no triple.</>}</p>
  </>
}

function BruteForceCount() {
  const nums = [3, 1, 4, 2, 5]
  const n = nums.length
  const triples = (n * (n - 1) * (n - 2)) / 6
  return <>
    <ValueRow label="Sample values" nums={nums} />
    <p>This array has {n} values, so there are {triples} triples of positions to check.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <CandidateBoard nums={run.input.nums} frame={frame} />
      <p>{frame.message}</p>
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeScene id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-strict') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StrictPairs />
  </>

  if (id === 'req-triplet-meaning') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TripleExample />
  </>

  if (id === 'intuition-two-candidates' || id === 'intuition-second-meaning') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LatestCandidates run={run} />
  </>

  if (id === 'intuition-stop-early') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CandidateBoard nums={run.input.nums} frame={run.frames[run.frames.length - 1]} />
  </>

  if (id === 'alt-brute-force') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BruteForceCount />
  </>

  if (id === 'alt-prefix-suffix') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PrefixSuffix />
  </>

  if (id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>

  return null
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
