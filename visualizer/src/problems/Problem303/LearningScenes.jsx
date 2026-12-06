// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from an authored sample run for scenes that show a case the current input may not reach.
import { buildTrace, parseInput } from './algorithm.js'

const sampleRun = json => buildTrace(parseInput(json))

const SAMPLES = {
  spread: '{"nums":[4,-7,12,3,-2,9,5,-6,8],"left":2,"right":7}',
  fromZero: '{"nums":[3,-1,4,1],"left":0,"right":2}',
  single: '{"nums":[5,-8,2],"left":1,"right":1}',
  negatives: '{"nums":[-4,-2,-9,-1],"left":1,"right":3}',
  whole: '{"nums":[2,5,-3],"left":0,"right":2}',
}

const CELL_STYLE = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  inRange: { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--primary)', borderWidth: 2 },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  dim: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

// A row of numbers. marks maps an index to { state, caption }. Indices outside marks are plain.
function ValueStrip({ label, values, marks = {}, base = 'kept' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {values.map((value, index) => {
      const mark = marks[index] ?? { state: base, caption: '' }
      return <span key={index} style={{ ...CELL_STYLE.base, ...CELL_STYLE[mark.state] }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{mark.caption || `#${index}`}</small>
      </span>
    })}
  </div>
}

const rangeMarks = (left, right, extra = {}) => {
  const marks = {}
  for (let k = left; k <= right; k += 1) marks[k] = { state: 'inRange', caption: 'in range' }
  return { ...marks, ...extra }
}

// The original array with the queried range outlined.
function InputRange({ run }) {
  const { nums, left, right } = run.input
  return <>
    <ValueStrip label="Input values" values={nums} marks={rangeMarks(left, right)} />
    <p>The query asks for the sum of the outlined values, from index {left} to index {right}. Both ends are included.</p>
  </>
}

// The answer for the current input, next to the values it adds up.
function Outcome({ run }) {
  const { nums, left, right } = run.input
  const marks = rangeMarks(left, right)
  return <>
    <ValueStrip label="Values in the query" values={nums} marks={marks} />
    <p>Sum of nums[{left}..{right}] = <output>{run.result}</output></p>
  </>
}

// Shows the difference of two prefix entries: the values through right minus the values before left.
function DifferenceExample({ run }) {
  const { left, right } = run.input
  const { prefix, nums } = run.frames.at(-1)
  const through = prefix[right + 1]
  const before = prefix[left]
  return <>
    <ValueStrip label="Prefix sums" values={prefix} marks={{
      [left]: { state: 'dim', caption: 'before' },
      [right + 1]: { state: 'hot', caption: 'through' },
    }} />
    <p>prefix[{right + 1}] = {through} covers nums[0..{right}]. prefix[{left}] = {before} covers nums[0..{left - 1}]. Removing the second from the first leaves nums[{left}..{right}] = {through - before}.</p>
    <ValueStrip label="Input values" values={nums} marks={rangeMarks(left, right)} />
  </>
}

// Each build frame adds one value. The new prefix entry is highlighted.
function BuildSteps({ run }) {
  const builds = run.frames.filter(frame => frame.phase === 'build')
  return <ol>{builds.map((frame, k) => <li key={k}>
    <ValueStrip label={`Input after value ${frame.index + 1}`} values={run.input.nums} marks={{ [frame.index]: { state: 'hot', caption: 'added' } }} />
    <ValueStrip label={`Prefix after value ${frame.index + 1}`} values={frame.prefix} marks={{ [frame.prefix.length - 1]: { state: 'hot', caption: 'new' } }} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

// The start frame: only the empty prefix exists.
function StartFrame({ run }) {
  const frame = run.frames.find(item => item.phase === 'init')
  return <>
    <ValueStrip label="Prefix at start" values={frame.prefix} marks={{ 0: { state: 'hot', caption: 'empty' } }} />
    <p>{frame.message} {frame.why}</p>
  </>
}

// The query frame: the two prefix entries used by the answer.
function QueryFrame({ run }) {
  const frame = run.frames.find(item => item.phase === 'query')
  const { left, right } = run.input
  return <>
    <ValueStrip label="Prefix used by the query" values={frame.prefix} marks={{
      [left]: { state: 'dim', caption: 'L' },
      [right + 1]: { state: 'hot', caption: 'R+1' },
    }} />
    <p>{frame.message}</p>
  </>
}

// The first frame where left is zero: the subtraction uses prefix[0] = 0.
function FromZero() {
  const sample = sampleRun(SAMPLES.fromZero)
  const { prefix } = sample.frames.at(-1)
  return <>
    <ValueStrip label="Prefix with a query from zero" values={prefix} marks={{ 0: { state: 'hot', caption: 'empty' }, [sample.input.right + 1]: { state: 'hot', caption: 'through' } }} />
    <p>A query starting at index 0 subtracts prefix[0] = 0, so the answer is just prefix[{sample.input.right + 1}] = <output>{sample.result}</output>.</p>
  </>
}

// A query with left equal to right reads two neighbouring prefix entries.
function SingleValue() {
  const sample = sampleRun(SAMPLES.single)
  const { prefix, nums, left } = sample.frames.at(-1)
  return <>
    <ValueStrip label="Single-value input" values={nums} marks={rangeMarks(left, left)} />
    <ValueStrip label="Single-value prefix" values={prefix} marks={{ [left]: { state: 'dim', caption: 'L' }, [left + 1]: { state: 'hot', caption: 'R+1' } }} />
    <p>The answer is prefix[{left + 1}] - prefix[{left}] = <output>{sample.result}</output>, which is the single value nums[{left}].</p>
  </>
}

// Negative values make the prefix go down. The subtraction still gives the right sum.
function NegativeValues() {
  const sample = sampleRun(SAMPLES.negatives)
  const { prefix, nums, left, right } = sample.frames.at(-1)
  return <>
    <ValueStrip label="Negative input" values={nums} marks={rangeMarks(left, right)} />
    <ValueStrip label="Prefix with negatives" values={prefix} marks={{ [left]: { state: 'dim', caption: 'L' }, [right + 1]: { state: 'hot', caption: 'R+1' } }} />
    <p>The prefix falls as values are added, but the difference still gives <output>{sample.result}</output>.</p>
  </>
}

const SCENE_TEXT = {
  'input-output': 'The input is an object with the array nums, and the query bounds left and right. The output is the sum of the values from index left to index right, both included.',
  'expected-answer': 'The answer for each query is a single number. Each query is independent, and the array never changes between queries.',
  'req-inclusive-range': 'Both ends of the query are part of the sum. A query from 2 to 7 adds six values, not five.',
  'req-immutable': 'The array is fixed after it is given. That is why the sums can be prepared once and reused for every query.',
  'impl-start': 'Start with prefix[0] = 0. It stands for the empty prefix, so no values are counted yet.',
  'impl-build': 'For each value, add it to the last prefix entry. The new entry is the sum of all values up to and including that one.',
  'impl-query': 'A query subtracts the prefix before left from the prefix through right. The two prefix entries are read directly, so no values are added again.',
  'impl-done': 'The query returns the difference. Its result is the sum of the outlined values.',
  'intuition-difference': 'Prefix sums turn a range into a difference. The total through right, minus the total before left, leaves exactly the values inside the range.',
  'edge-from-zero': 'A query that starts at index 0 has no values before it. prefix[0] = 0 makes the subtraction work without a special case.',
  'edge-single-value': 'When left equals right, the range holds one value. The difference of two neighbouring prefix entries returns that value.',
  'edge-negative-values': 'Negative values lower the prefix. The subtraction still isolates the range, because the values before left are removed whatever their sign.',
  'chosen-strategy': 'Build the prefix list once in O(n) time, then answer each query with two reads and a subtraction in O(1) time. The extra space is O(n).',
}

// Each scene names the frames it draws. Scenes that need a case the current input may not reach
// use an authored sample run instead.
const SCENE_BODY = {
  'input-output': InputRange,
  'expected-answer': Outcome,
  'req-inclusive-range': InputRange,
  'req-immutable': InputRange,
  'impl-start': StartFrame,
  'impl-build': BuildSteps,
  'impl-query': QueryFrame,
  'impl-done': Outcome,
  'intuition-difference': DifferenceExample,
  'edge-from-zero': () => <FromZero />,
  'edge-single-value': () => <SingleValue />,
  'edge-negative-values': () => <NegativeValues />,
  'chosen-strategy': Outcome,
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  if (scene.id === 'impl-build') {
    return run.frames.filter(frame => frame.phase === 'build').map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  return [{ title: scene.title, narration: text }]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title
  const Body = SCENE_BODY[id]
  if (!run || !Body) return <p>{text}</p>
  return <>
    <p>{text}</p>
    <Body run={run} />
  </>
}
