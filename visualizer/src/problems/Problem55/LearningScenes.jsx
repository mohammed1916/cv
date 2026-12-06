// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-jump-meaning', 'req-farthest-reach', 'edge-single', 'edge-zero-blocks', 'edge-zero-end', 'edge-first-zero', 'edge-long-true'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-reach-check', 'intuition-stop-early', 'intuition-extensions'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-dp-table', 'alt-backward-goal'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-check', 'impl-update', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-single': { label: 'One index', nums: [5] },
  'edge-zero-blocks': { label: 'A zero blocks the way', nums: [1, 0, 1] },
  'edge-zero-end': { label: 'Zeros after the reach is enough', nums: [3, 0, 0, 0] },
  'edge-first-zero': { label: 'A zero at the start', nums: [0, 1] },
  'edge-long-true': { label: 'Thirteen indices with zeros', nums: [4, 0, 2, 0, 1, 0, 3, 0, 0, 2, 1, 0, 1] },
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'check',
  'impl-update': frame => frame.phase === 'update',
  'impl-finish': frame => frame.phase === 'done' || frame.phase === 'stuck',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with maxReach at 0, because index 0 is always where the walk begins.',
  'impl-check': 'For each index, return False if i is greater than maxReach. Otherwise the index is reachable and the scan continues.',
  'impl-update': 'Extend the reach with i + nums[i], and keep the larger of the old and new values as maxReach.',
  'impl-finish': 'When the stuck test fires, the function returns False. If the loop finishes, every index was reachable, so it returns True.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is an array of non-negative integers. Each value is the largest forward jump allowed from that index, so a zero means that index cannot move forward. The output is True when the last index can be reached from index 0, and False otherwise.',
  'expected-answer': 'The answer depends on whether the scan keeps up with every index. If it reaches an index beyond the farthest reach, that index and the last index are unreachable, so the result is False. If no such index appears, the result is True.',
  'req-jump-meaning': 'From index i, the value nums[i] lets you land on any index from i + 1 up to i + nums[i]. The highlighted cells show that range for the current index. The scan only looks forward, because the question asks about reaching the end.',
  'req-farthest-reach': 'The scan does not store every reachable index. It keeps one number, the farthest index reachable so far. Every index up to that number is reachable, so only a jump that goes further can change the answer. The table lists each time the number grew.',
  'edge-single': 'With one index there is nothing to jump to, and index 0 is already the last index. The scan must return True without looking at any other index. This case checks the boundary of the loop.',
  'edge-zero-blocks': 'Index 1 holds a zero, so it cannot push the reach past index 1. Index 2 is still beyond the reach of index 0, so the scan gets stuck there and returns False. A zero blocks the path only when no earlier jump covers the next index.',
  'edge-zero-end': 'The first jump already reaches the last index. The zeros after it do not matter, because the reach only needs to cover the end. The scan keeps checking each index and never gets stuck.',
  'edge-first-zero': 'The start has a zero jump, so the reach stays at index 0. Index 1 is beyond that reach, so the scan stops immediately. The answer is False even though the array has more indices.',
  'edge-long-true': 'This longer array has zeros in several places, yet earlier jumps keep covering the next index each time. The reach grows in steps and finally covers the last index, so the result is True. It shows that a zero is harmless when an earlier jump crosses it.',
  'intuition-reach-check': 'Index i is reachable exactly when it does not lie beyond maxReach. One number answers that question for every index, so the scan does not need to remember which earlier indices were reachable. The comparison below is the check from this frame.',
  'intuition-stop-early': 'Once an index lies beyond maxReach, no earlier jump covers it, and the reach cannot grow past that point through unreachable indices. Later indices are beyond the reach as well. The scan can therefore stop with False at the first gap.',
  'intuition-extensions': 'Most indices do not extend the reach, because their jump ends before the current maximum. The scan still visits each index once, and maxReach only moves forward. The table above separates the steps where it grew from the ones where it did not.',
  'alt-dp-table': 'Mark an index as reachable when some earlier reachable index can jump to it. Each index checks every earlier index, so this takes O(n squared) time. It is correct, but it does more work than the forward reach needs.',
  'alt-backward-goal': 'Start with the last index as the goal and move left. An index becomes the new goal when its jump lands on or past the current goal. If the goal ends at index 0, the last index is reachable. This takes one pass but reasons in reverse.',
  'chosen-strategy': 'Both the forward reach and the backward goal make one pass over the array. The forward reach keeps only one number and follows the wording of the problem, so it is the approach the code uses. It runs in O(n) time with O(1) extra space.',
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

// Cells of the input row. The state is decided by the frame: current index, the jump range from it,
// indices within the reach, and indices beyond the reach.
function IndexStrip({ nums, frame }) {
  const current = frame.i ?? -1
  const reach = frame.maxReach ?? 0
  const hasJump = frame.candidate !== null && frame.candidate !== undefined
  const stuck = frame.phase === 'stuck'
  return <div aria-label="Index strip" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {nums.map((value, index) => {
      let state = 'beyond'
      if (index === current) state = stuck ? 'stuck' : 'current'
      else if (hasJump && index > current && index <= frame.candidate) state = 'target'
      else if (index <= reach) state = 'reach'
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ ...CELL.base, ...CELL[state] }}>{value}</span>
        <small>{index}</small>
      </div>
    })}
    <small style={{ alignSelf: 'center', marginLeft: 6 }}>maxReach = {reach}</small>
  </div>
}

const CELL = {
  base: { minWidth: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', boxSizing: 'border-box' },
  reach: { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--primary)' },
  target: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed', borderColor: 'var(--primary)', borderWidth: 2 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  stuck: { background: '#fecaca', color: '#0f172a', fontWeight: 700, borderColor: '#dc2626' },
  beyond: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, borderStyle: 'dashed' },
}

// Replays frames as strips, one per frame, with the frame message under each.
function Walk({ run, phases }) {
  const frames = run.frames.filter(frame => !phases || phases.includes(frame.phase))
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <IndexStrip nums={run.input} frame={frame} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <IndexStrip nums={run.input} frame={last} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

function EdgeScene({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = buildTrace(example.nums)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: nums = [{example.nums.join(', ')}]</p>
    <Walk run={sample} phases={['check', 'update', 'stuck', 'done']} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

function FirstJump({ run }) {
  const frame = run.frames.find(item => item.phase === 'update') ?? run.frames[0]
  if (frame.i === undefined || frame.i < 0) return <IndexStrip nums={run.input} frame={frame} />
  const landing = frame.candidate
  return <>
    <IndexStrip nums={run.input} frame={frame} />
    <p>From index {frame.i}, a jump of {run.input[frame.i]} covers indices {frame.i + 1} to {landing}.</p>
  </>
}

function GrowthTable({ run }) {
  const updates = run.frames.filter(frame => frame.phase === 'update')
  if (!updates.length) return <p>No index was processed for the current input.</p>
  return <table>
    <thead><tr><th>i</th><th>nums[i]</th><th>i + nums[i]</th><th>maxReach before</th><th>maxReach after</th></tr></thead>
    <tbody>{updates.map(frame => <tr key={frame.i}>
      <td>{frame.i}</td><td>{run.input[frame.i]}</td><td>{frame.candidate}</td><td>{frame.previousReach}</td><td>{frame.maxReach}</td>
    </tr>)}</tbody>
  </table>
}

function CompareLine({ run, phase }) {
  const frame = run.frames.find(item => item.phase === phase && item.compare)
  if (!frame) return <p>This comparison does not run for the current input.</p>
  const { compare } = frame
  return <p>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}. {compare.verdict}</p>
}

function StopEarly({ run }) {
  const stuck = run.frames.find(frame => frame.phase === 'stuck')
  if (stuck) return <>
    <IndexStrip nums={run.input} frame={stuck} />
    <p>{stuck.message}</p>
  </>
  const sample = buildTrace(EDGE_EXAMPLES['edge-zero-blocks'].nums)
  const frame = sample.frames.find(item => item.phase === 'stuck')
  return <>
    <p>The current input never gets stuck. Here is the sample [1, 0, 1], which does.</p>
    <IndexStrip nums={sample.input} frame={frame} />
    <p>{frame.message}</p>
  </>
}

// Dynamic programming: reachable[i] is true if some reachable earlier index j can jump to i.
function coverage(nums) {
  const n = nums.length
  const reach = Array(n).fill(false)
  const by = Array(n).fill(-1)
  reach[0] = true
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (reach[j] && j + nums[j] >= i) {
        reach[i] = true
        by[i] = j
        break
      }
    }
  }
  return { reach, by }
}

function DpTable({ run }) {
  const { reach, by } = coverage(run.input)
  return <>
    <div aria-label="Reachable table" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      {run.input.map((value, index) => <span key={index} style={{ ...CELL.base, ...(reach[index] ? CELL.reach : CELL.beyond), flexDirection: 'column', height: 'auto', padding: '4px 6px' }}>
        <span>{value}</span>
        <small>{index}</small>
        <small>{reach[index] ? (by[index] >= 0 ? `from ${by[index]}` : 'start') : 'no'}</small>
      </span>)}
    </div>
    <p>The last index is <output>{reach[reach.length - 1] ? 'reachable' : 'not reachable'}</output>, which matches the forward scan.</p>
  </>
}

// Backward goal: start from the last index, and move the goal left when a jump reaches it.
function goalChain(nums) {
  const chain = [nums.length - 1]
  let goal = nums.length - 1
  for (let i = nums.length - 2; i >= 0; i--) {
    if (i + nums[i] >= goal) {
      goal = i
      chain.push(i)
    }
  }
  return { chain, reachable: goal === 0 }
}

function BackwardGoal({ run }) {
  const { chain, reachable } = goalChain(run.input)
  return <>
    <div aria-label="Goal positions" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      {chain.map((index, step) => <span key={step} style={{ ...CELL.base, ...CELL.current }}>{index}</span>)}
    </div>
    <p>The goal moves to {chain.map(index => index).join(', then ')}. The last index is <output>{reachable ? 'reachable' : 'not reachable'}</output>.</p>
  </>
}

function AgreeLine({ run }) {
  const { reachable } = goalChain(run.input)
  return <p>Forward reach gives <output>{String(run.result)}</output> and the backward goal gives <output>{String(reachable)}</output>. {reachable === run.result ? 'They agree.' : 'They disagree.'}</p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <IndexStrip nums={run.input} frame={frame} />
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

  if (id === 'req-jump-meaning') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstJump run={run} />
  </>

  if (id === 'req-farthest-reach') return <>
    <p>{SCENE_TEXT[id]}</p>
    <GrowthTable run={run} />
  </>

  if (id === 'intuition-reach-check') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CompareLine run={run} phase="check" />
  </>

  if (id === 'intuition-stop-early') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StopEarly run={run} />
  </>

  if (id === 'intuition-extensions') return <>
    <p>{SCENE_TEXT[id]}</p>
    <GrowthTable run={run} />
  </>

  if (id === 'alt-dp-table') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DpTable run={run} />
  </>

  if (id === 'alt-backward-goal') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BackwardGoal run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <AgreeLine run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
