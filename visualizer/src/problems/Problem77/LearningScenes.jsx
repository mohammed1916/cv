// Guided-story scenes for Problem 77. Every picture reads the trace frames that the solver emits,
// so the number line and the path always match the pseudocode line the narration explains.
import { buildTrace, binomial } from './algorithm.js'

// Authored stages. The shared story wiring can read this list to build the journey.
export const STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    { id: 'input-output', title: 'Input and output' },
    { id: 'expected-answer', title: 'Expected answer' },
  ] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: [
    { id: 'req-increasing', title: 'Increasing values only' },
    { id: 'edge-k-equals-n', title: 'Edge: k equals n' },
    { id: 'edge-k-one', title: 'Edge: k is one' },
  ] },
  { id: 'mechanic', label: 'Mechanic', title: 'Follow the search', scenes: [
    { id: 'mech-bound', title: 'Prune the candidates' },
    { id: 'mech-choose-recurse', title: 'Choose, then recurse' },
    { id: 'mech-record', title: 'Record a full group' },
    { id: 'mech-undo', title: 'Undo the choice' },
  ] },
  { id: 'implementation', label: 'Implementation', title: 'Read the code', scenes: [
    { id: 'impl-start', title: 'Start the search' },
    { id: 'impl-bound', title: 'Compute the bound' },
    { id: 'impl-choose', title: 'Append a candidate' },
    { id: 'impl-record', title: 'Store a copy' },
    { id: 'impl-undo', title: 'Remove the candidate' },
    { id: 'impl-done', title: 'Return the groups' },
  ] },
  { id: 'intuition', label: 'Strategy', title: 'Why this approach', scenes: [
    { id: 'chosen-strategy', title: 'The chosen approach' },
  ] },
]

// Own sample used when the current run never reaches a frame a scene needs.
const SAMPLE = buildTrace({ n: 5, k: 3 })
const EDGE_EXAMPLES = [
  { sceneId: 'edge-k-equals-n', label: 'k equals n: only one group exists', input: { n: 3, k: 3 } },
  { sceneId: 'edge-k-one', label: 'k is one: every number is a group', input: { n: 4, k: 1 } },
]

const range = (from, to) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i)

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-bound': frame => frame.phase === 'bound',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-record': frame => frame.phase === 'record',
  'impl-undo': frame => frame.phase === 'unchoose',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty path and candidates beginning at 1.',
  'impl-bound': 'Compute the last value that can still begin a full group. Values above it are skipped by the loop.',
  'impl-choose': 'Append the candidate to the path, because the loop has picked it.',
  'impl-record': 'The path holds k values, so store a copy in the results and stop this branch.',
  'impl-undo': 'Remove the last value so the loop can try the next candidate in the same slot.',
  'impl-done': 'Every branch has been searched, so the recorded groups are the answer.',
}

const SCENE_TEXT = {
  'input-output': 'The input is an object with two integers, n and k, where 1 <= k <= n <= 20. The output lists every group of k different numbers taken from 1 to n. The order of the groups and of the values inside each group does not matter.',
  'expected-answer': 'Each answer is a set of k numbers with no repeats. Writing every group with its values in increasing order means the same group is never produced twice. The number of answers equals C(n, k), so the final count can be checked against it.',
  'req-increasing': 'Values inside a group are picked in increasing order. The next search always starts after the value just chosen, so a group such as [2, 1] can never appear. This is what makes each group appear exactly once.',
  'edge-k-equals-n': 'When k equals n, the only possible group is every number from 1 to n. The search follows the same steps and records exactly one group.',
  'edge-k-one': 'When k is 1, each single number forms its own group. Each branch records as soon as one value is chosen, so the answer has n groups.',
  'mech-bound': 'Before the loop, the code finds the largest value that can still begin a full group. Values above that bound are pruned, because too few numbers would remain after them to fill the group.',
  'mech-choose-recurse': 'Inside the loop the candidate is appended to the path, and the recursive call starts after it. The next choice therefore comes from larger values, so the path stays increasing.',
  'mech-record': 'When the path holds k values, a copy of it is appended to the results. The path keeps changing afterwards, so storing the copy is what keeps this group.',
  'mech-undo': 'After the recursive call returns, the last value is removed from the path. This restores the path so the loop can try the next candidate in the same slot.',
  'chosen-strategy': 'The chosen approach is backtracking with increasing values. It builds each group once, prunes branches that have too few candidates, and copies only finished groups. The work grows with the number of groups times k.',
}

// Authored narration for every scene, paired with the frames that scene uses.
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

// Finds the first frame matching test in the run, or in the sample run when the run never reaches it.
function pick(run, test) {
  const own = run.frames.find(test)
  if (own) return { frame: own, n: run.input.n, k: run.input.k }
  const sample = SAMPLE.frames.find(test)
  return sample ? { frame: sample, n: SAMPLE.input.n, k: SAMPLE.input.k } : null
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34,
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700,
}

const CELL_STATE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  path: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  candidate: { background: 'var(--surface)', color: 'var(--text)', border: '2px solid var(--primary)' },
  before: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.4 },
  pruned: { background: 'transparent', color: 'var(--text)', opacity: 0.45, borderStyle: 'dashed', textDecoration: 'line-through' },
}

// The numbers 1 to n. Filled = in the path, outlined = still allowed as the next candidate,
// dashed = pruned because too few values would remain, faded before the start.
function NumberLine({ n, path = [], start = null, last = null, current = null, label }) {
  const hasRange = start !== null && last !== null
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {range(1, n).map(value => {
        let state = 'plain'
        if (path.includes(value)) state = 'path'
        else if (hasRange && value >= start && value <= last) state = 'candidate'
        else if (hasRange && value < start) state = 'before'
        else if (hasRange && value > last) state = 'pruned'
        const style = { ...CELL, ...CELL_STATE[state] }
        if (current === value) style.outline = '3px solid #f59e0b'
        return <span key={value} style={style}>{value}</span>
      })}
    </div>
  </figure>
}

function PathChips({ path, k }) {
  return <p>Current path ({path.length} of {k}): {path.length === 0
    ? <em>empty</em>
    : <span style={{ fontFamily: 'monospace' }}>[{path.join(', ')}]</span>}</p>
}

function Groups({ groups, label }) {
  if (!groups.length) return <p><em>no groups yet</em></p>
  return <ul aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
    {groups.map((group, index) => <li key={index} style={{ fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 4, padding: '2px 6px' }}>[{group.join(', ')}]</li>)}
  </ul>
}

function Outcome({ run }) {
  const total = binomial(run.input.n, run.input.k)
  return <>
    <NumberLine n={run.input.n} label="Values available" />
    <p>Input: n = {run.input.n}, k = {run.input.k}.</p>
    <Groups groups={run.result} label="Final groups" />
    <p>Found {run.result.length} groups. C(n, k) = {total}, so the count {run.result.length === total ? 'matches' : 'does not match'}.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <NumberLine n={sample.input.n} label="Example values" />
    <Groups groups={sample.result} label="Example groups" />
  </section>
}

function Bound({ run }) {
  const found = pick(run, f => f.phase === 'bound' && f.path.length === 0)
  if (!found) return null
  const { frame, n, k } = found
  return <>
    <NumberLine n={n} path={frame.path} start={frame.start} last={frame.last} label="Candidate range" />
    <p>The first call needs {k} values, so the last usable candidate is {frame.last}. {frame.why}</p>
  </>
}

function ChooseRecurse({ run }) {
  const found = pick(run, f => f.phase === 'recurse' && f.path.length >= 2)
  if (!found) return null
  const { frame, n, k } = found
  return <>
    <NumberLine n={n} path={frame.path} start={frame.start} last={frame.last} current={frame.current} label="Chosen path" />
    <PathChips path={frame.path} k={k} />
    <p>{frame.why}</p>
  </>
}

function Record({ run }) {
  const found = pick(run, f => f.phase === 'record')
  if (!found) return null
  const { frame, n, k } = found
  return <>
    <NumberLine n={n} path={frame.path} label="Full path" />
    <PathChips path={frame.path} k={k} />
    <Groups groups={frame.res} label="Recorded so far" />
    <p>{frame.why}</p>
  </>
}

function Undo({ run }) {
  const found = pick(run, f => f.phase === 'unchoose')
  if (!found) return null
  const { frame, n, k } = found
  return <>
    <NumberLine n={n} path={frame.path} start={frame.start} last={frame.last} current={frame.current} label="After undo" />
    <PathChips path={frame.path} k={k} />
    <p>{frame.why}</p>
  </>
}

// One small picture per frame of an implementation phase. Long traces show the first frames only.
function PhaseFrames({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const shown = frames.slice(0, 12)
  return <>
    <ol>{shown.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <NumberLine n={run.input.n} path={frame.path} start={frame.start} last={frame.last} current={frame.current} label="Search state" />
    </li>)}</ol>
    {frames.length > shown.length && <p>Showing {shown.length} of {frames.length} steps.</p>}
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <PhaseFrames run={run} filter={IMPLEMENTATION_FILTERS[id]} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-increasing') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Groups groups={run.result} label="Groups written in increasing order" />
    <p>Every recorded group is already sorted, and no group repeats a value.</p>
  </>

  if (id === 'mech-bound') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Bound run={run} />
  </>

  if (id === 'mech-choose-recurse') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ChooseRecurse run={run} />
  </>

  if (id === 'mech-record') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Record run={run} />
  </>

  if (id === 'mech-undo') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Undo run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
