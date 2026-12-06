// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Own sample inputs for the edge and table scenes. They are not statement examples.
const TABLE_SAMPLE = [2, 3, 5]
const EDGE_EXAMPLES = [
  { sceneId: 'edge-odd-total', label: 'Odd total', input: [2, 3, 6] },
  { sceneId: 'edge-single-number', label: 'One number', input: [8] },
  { sceneId: 'edge-no-split', label: 'Even total, no split', input: [6, 2] },
  { sceneId: 'edge-early-stop', label: 'Target reached early', input: [3, 3, 3, 4, 5] },
]

// Implementation scenes show the trace frames that match one phase of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-parity': frame => frame.phase === 'parity',
  'impl-item': frame => frame.phase === 'item',
  'impl-sweep': frame => frame.phase === 'sweep',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Set up the total, the target, and a table where only sum 0 is reachable.',
  'impl-parity': 'Check the remainder of the total when divided by 2. An odd remainder ends the search, and an even one lets the search continue.',
  'impl-item': 'Take the next number. Every sum already reachable may now also be reached by adding this number.',
  'impl-sweep': 'Sweep the sums from the target down to the number. Going downward means the number is used at most once in this pass.',
  'impl-done': 'Return whether the target sum is reachable. The loop can stop as soon as it is.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of positive integers. The output is true when the list can be split into two groups with equal sums, and false otherwise. Every number must go into exactly one group.',
  'expected-answer': 'The answer is true only when some group of numbers adds up to exactly half of the total. If the other half is the remaining numbers, it automatically adds up to the other half too.',
  'req-equal-halves': 'Two equal halves must have the same sum, so their sums add to the total. That means each half is exactly half of the total. A total that cannot be divided evenly can never be split this way.',
  'req-odd-total': 'If the total is odd, the two halves would have to add to an odd number while each half is a whole number. Two equal whole numbers always add to an even number, so the answer is false at once.',
  'intuition-sum-table': 'Instead of trying every group, track which sums can be built. Each entry says whether a sum from 0 to the target can be made from the numbers seen so far. The table answers the question for every sum at once.',
  'intuition-each-once': 'Each number may be used at most once. Sweeping the sums from high to low means a new reach never builds on a reach made by the same number. That keeps every number to one use in each pass.',
  'impl-start': IMPLEMENTATION_TEXT['impl-start'],
  'impl-parity': IMPLEMENTATION_TEXT['impl-parity'],
  'impl-item': IMPLEMENTATION_TEXT['impl-item'],
  'impl-sweep': IMPLEMENTATION_TEXT['impl-sweep'],
  'impl-done': IMPLEMENTATION_TEXT['impl-done'],
  'edge-odd-total': 'A list with an odd total is rejected before any table is built. No group can reach half of an odd number, so the search stops at the parity check.',
  'edge-single-number': 'With one number, the only sums that can be formed are 0 and the number itself. The target is half of that number, which is neither 0 nor the number, so the answer is false. The table still runs, because the total is even.',
  'edge-no-split': 'Here the total is even, so a table is built. No group of these numbers adds to half the total, so every sum up to the target stays unreachable and the answer is false.',
  'edge-early-stop': 'Once the target is reachable, the answer is already known. The loop returns true without reading the remaining numbers, which saves work on longer lists.',
  'alt-subset-enumeration': 'Trying every subset checks each possible group directly. It is exact, but the number of subsets doubles with each added number, so it is only practical for very small lists.',
  'chosen-strategy': 'The sum table keeps only one boolean per sum, and each number sweeps that table once. The work is about the number of items times the target, which is far less than trying every subset.',
}

// Subsets of a short list, used by the enumeration scene to show how many groups it has to check.
function subsetCount(nums) {
  return 2 ** nums.length
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 4px', borderRadius: 6, border: '1px solid var(--border)', fontSize: '0.85em' },
  off: { background: 'var(--surface)', color: 'var(--text-muted, var(--text))' },
  on: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  fresh: { background: 'var(--success, #16a34a)', color: '#fff', fontWeight: 700 },
  target: { outline: '2px solid var(--primary)', outlineOffset: 1 },
}

// The table of sums 0..target. Reachable sums are filled, newly reached sums in this step are green, the target is outlined.
function SumTable({ reachable, target, fresh = [] }) {
  if (target == null || !reachable?.length) return <small>The total is odd, so no table is built.</small>
  const freshSet = new Set(fresh)
  return <div aria-label={`Reachable sums 0 to ${target}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 3, margin: '8px 0' }}>
    {reachable.map((ok, sum) => {
      const style = { ...CELL.base, ...(freshSet.has(sum) ? CELL.fresh : ok ? CELL.on : CELL.off), ...(sum === target ? CELL.target : null) }
      return <span key={sum} style={style} title={`sum ${sum}`}>{sum}</span>
    })}
  </div>
}

function NumberRow({ nums, current }) {
  return <div aria-label="Numbers" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => <span key={index} style={{
      ...CELL.base, minWidth: 34, fontWeight: 700,
      ...(index === current ? CELL.on : CELL.off),
    }}>{value}</span>)}
  </div>
}

// Shows the total and whether the parity check passes, using the comparison in the trace frame.
function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Parity comparison">
    <output>{compare.left.label} = {compare.left.value}</output> compared with <output>{compare.right.label} = {compare.right.value}</output>
    {' '}({compare.op}). {compare.verdict}
  </p>
}

// Drawn from the same run the walkthrough uses. Each implementation frame shows the table as that frame saw it.
function ImplementationFrames({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.index != null && <NumberRow nums={run.input} current={frame.index} />}
    <Compare compare={frame.compare} />
    {frame.target != null && <SumTable reachable={frame.reachable} target={frame.target} fresh={frame.newSums} />}
    {frame.result != null && <p>Result so far: <output>{String(frame.result)}</output></p>}
  </li>)}</ol>
}

function Outcome({ run }) {
  return <>
    <NumberRow nums={run.input} />
    <p>Total: <output>{run.frames[0].total}</output>. Result for the current input: <output>{String(run.result)}</output>.</p>
  </>
}

// Uses the run's own table when it has one, otherwise the authored sample.
function tableRun(run) {
  if (run.frames.some(frame => frame.target != null)) return run
  return buildTrace(TABLE_SAMPLE)
}

function FinalTable({ run }) {
  const source = tableRun(run)
  const last = source.frames.filter(frame => frame.target != null).at(-1)
  return <>
    <NumberRow nums={source.input} />
    <SumTable reachable={last.reachable} target={last.target} />
    <p>Each cell says whether that sum can be built from the numbers. The target is outlined.</p>
  </>
}

function EachOnce() {
  const nums = TABLE_SAMPLE
  const trace = buildTrace(nums)
  const sweeps = trace.frames.filter(frame => frame.phase === 'sweep')
  return <ol>{sweeps.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <SumTable reachable={frame.reachable} target={frame.target} fresh={frame.newSums} />
  </li>)}</ol>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <NumberRow nums={example.input} />
    <p>Result for this example: <output>{String(sample.result)}</output>.</p>
    {sample.frames.filter(frame => frame.target != null).length > 0 && <SumTable
      reachable={sample.frames.filter(frame => frame.target != null).at(-1).reachable}
      target={sample.frames.filter(frame => frame.target != null).at(-1).target} />}
    <ol>{sample.frames.map((frame, index) => <li key={index}>{frame.message}</li>)}</ol>
  </section>
}

function EnumerationExample() {
  const nums = TABLE_SAMPLE
  return <>
    <NumberRow nums={nums} />
    <p>This list has <output>{subsetCount(nums)}</output> subsets, so the enumeration checks that many groups. The table approach checks one row per number instead.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationFrames run={run} filter={IMPLEMENTATION_FILTERS[id]} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-equal-halves' || id === 'req-odd-total') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ImplementationFrames run={run} filter={frame => frame.phase === 'parity'} />
  </>

  if (id === 'intuition-sum-table') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalTable run={run} />
  </>

  if (id === 'intuition-each-once') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EachOnce />
  </>

  if (id === 'alt-subset-enumeration') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EnumerationExample />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalTable run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
