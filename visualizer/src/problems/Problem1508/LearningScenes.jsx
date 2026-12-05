import { buildTrace } from './algorithm'
import { EDGE_INPUTS, IMPLEMENTATION_PHASES, SCENE_TEXT, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const TONE_BACKGROUND = {
  kept: 'color-mix(in srgb, var(--primary) 22%, var(--surface2))',
  inside: 'color-mix(in srgb, var(--primary) 22%, var(--surface2))',
  current: 'color-mix(in srgb, var(--success) 35%, var(--surface2))',
  skipped: 'transparent',
}

// A row of value boxes. Each item may carry a small caption and a tone that highlights it.
function Cells({ label, items }) {
  return <div role="group" aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {items.map((item, i) => <div key={i} style={{
      minWidth: 36, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
      color: item.tone === 'skipped' ? 'var(--text-muted)' : 'var(--text)',
      border: `${item.tone === 'current' ? 2 : 1}px solid ${item.tone === 'current' ? 'var(--text)' : 'var(--border)'}`,
      background: TONE_BACKGROUND[item.tone] ?? 'var(--surface)',
    }}>
      {item.value}
      {item.sub && <small style={{ display: 'block', color: 'var(--text-muted)' }}>{item.sub}</small>}
    </div>)}
  </div>
}

// The input values, with the subarray from position from to position to (0-based) highlighted.
function InputRow({ nums, from = null, to = null }) {
  const inside = i => from !== null && to !== null && i >= from && i <= to
  return <Cells label="Input values" items={nums.map((v, i) => ({
    value: v, sub: `pos ${i + 1}`, tone: inside(i) ? 'inside' : undefined,
  }))} />
}

const framesOf = (run, phase) => run.frames.filter(frame => frame.phase === phase)
const generatedFrames = run => framesOf(run, 'generate')
const sortedSums = run => framesOf(run, 'sort').at(-1)?.snapshot.sums ?? []

// Requirement scenes: a fixed edge input, its sums in generated order, and the sorted ranks that are added.
function EdgeView({ id }) {
  const edge = EDGE_INPUTS[id]
  const trace = buildTrace(edge)
  const generated = generatedFrames(trace)
  const sorted = sortedSums(trace)
  return <>
    <InputRow nums={edge.nums} />
    <p>Ranks {edge.left} to {edge.right} are added.</p>
    <Cells label="Generated order" items={generated.map(frame => ({
      value: frame.snapshot.running, sub: `${frame.snapshot.start + 1}-${frame.snapshot.end + 1}`,
    }))} />
    <Cells label="Sorted sums" items={sorted.map((value, i) => ({
      value, sub: `rank ${i + 1}`, tone: i + 1 >= edge.left && i + 1 <= edge.right ? 'kept' : 'skipped',
    }))} />
    <output aria-label="Answer">Answer: {trace.result}</output>
  </>
}

// Input and expected-order scenes: the run's own sorted sums, with the requested window highlighted.
function SortedView({ run }) {
  const { left, right } = run.input
  return <Cells label="Sorted sums" items={sortedSums(run).map((value, i) => ({
    value, sub: `rank ${i + 1}`, tone: i + 1 >= left && i + 1 <= right ? 'kept' : 'skipped',
  }))} />
}

// Generated order against sorted order, so the reordering is visible.
function GeneratedVsSorted({ run }) {
  const { left, right } = run.input
  return <>
    <Cells label="Generated order" items={generatedFrames(run).map(frame => ({
      value: frame.snapshot.running, sub: `${frame.snapshot.start + 1}-${frame.snapshot.end + 1}`,
    }))} />
    <Cells label="Sorted sums" items={sortedSums(run).map((value, i) => ({
      value, sub: `rank ${i + 1}`, tone: i + 1 >= left && i + 1 <= right ? 'kept' : 'skipped',
    }))} />
  </>
}

// Every start (row) against every end (column). Each filled cell is one subarray sum.
function SubarrayGrid({ run }) {
  const n = run.input.nums.length
  const byCell = new Map(generatedFrames(run).map(frame => [`${frame.snapshot.start},${frame.snapshot.end}`, frame.snapshot.running]))
  return <table aria-label="Subarray sums by start and end" style={{ borderCollapse: 'collapse', margin: '8px 0', fontFamily: 'monospace' }}>
    <thead>
      <tr><th style={{ padding: 4 }}>start \ end</th>{run.input.nums.map((_, end) => <th key={end} style={{ padding: 4 }}>{end + 1}</th>)}</tr>
    </thead>
    <tbody>
      {Array.from({ length: n }, (_, start) => <tr key={start}>
        <th style={{ padding: 4 }}>{start + 1}</th>
        {Array.from({ length: n }, (_, end) => {
          const value = byCell.get(`${start},${end}`)
          return <td key={end} style={{
            border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'center',
            background: start === 0 && value !== undefined ? 'color-mix(in srgb, var(--primary) 22%, var(--surface2))' : 'var(--surface)',
          }}>{value ?? ''}</td>
        })}
      </tr>)}
    </tbody>
  </table>
}

// Extending one start by one value adds one term to the running total.
function RunningSumChain({ run }) {
  const nums = run.input.nums
  const chain = generatedFrames(run).filter(frame => frame.snapshot.start === 0)
  return <>
    <InputRow nums={nums} from={0} to={chain.at(-1)?.snapshot.end ?? 0} />
    <Cells label="Running sums from start 1" items={chain.map(frame => ({
      value: frame.snapshot.running, sub: `+ ${nums[frame.snapshot.end]}`,
      tone: frame.snapshot.end === chain.at(-1).snapshot.end ? 'current' : undefined,
    }))} />
  </>
}

// The first sum from each start is the single value at that position. These seed the heap.
function HeapSeeds({ run }) {
  const seeds = generatedFrames(run).filter(frame => frame.snapshot.end === frame.snapshot.start)
  return <>
    <InputRow nums={run.input.nums} />
    <Cells label="Heap seeds" items={seeds.map(frame => ({
      value: frame.snapshot.running, sub: `start ${frame.snapshot.start + 1}`,
    }))} />
    <p>The heap starts with {seeds.length} entries, one per start position.</p>
  </>
}

// Counting how many sums are at most a guessed value, using the sorted list as the reference.
function BoundaryCount({ run }) {
  const { left } = run.input
  const sorted = sortedSums(run)
  const boundary = sorted[left - 1]
  const count = sorted.filter(value => value <= boundary).length
  return <>
    <Cells label="Sorted sums with guess" items={sorted.map((value, i) => ({
      value, sub: `rank ${i + 1}`, tone: i + 1 === left ? 'current' : value <= boundary ? 'kept' : 'skipped',
    }))} />
    <p>Guess {boundary}: {count} sums are at most this value, so the count reaches rank {left}.</p>
  </>
}

// Reading every value of each subarray from scratch, compared with one read per subarray for the running total.
function WorkCount({ run }) {
  const frames = generatedFrames(run)
  const fromScratch = frames.reduce((total, frame) => total + frame.snapshot.end - frame.snapshot.start + 1, 0)
  return <Cells label="Value reads" items={[
    { value: fromScratch, sub: 'recompute each block' },
    { value: frames.length, sub: 'running total', tone: 'current' },
  ]} />
}

// Implementation scenes: the sums this operation has produced so far, with the current subarray or rank highlighted.
function OperationView({ phase, run, beat }) {
  if (!run) return <p>Run the input to see this step.</p>
  const frame = beat?.step ?? framesOf(run, phase).at(-1)
  const snap = frame?.snapshot ?? {}
  const sums = snap.sums ?? []
  const rank = snap.rank
  const left = run.input.left
  const hasWindow = snap.start !== undefined && snap.start !== null
  return <>
    <p role="status">{frame?.message ?? 'Nothing to show for this step.'}</p>
    <InputRow nums={run.input.nums} from={hasWindow ? snap.start : null} to={hasWindow ? snap.end : null} />
    <Cells label="Sums list" items={sums.map((value, i) => ({
      value,
      sub: rank !== undefined && i + 1 === rank ? 'current rank' : undefined,
      tone: rank !== undefined && i + 1 === rank ? 'current'
        : rank !== undefined && i + 1 >= left && i + 1 < rank ? 'kept' : undefined,
    }))} />
    {snap.total !== undefined && <p>Running total: <strong>{snap.total}</strong></p>}
    {snap.result !== undefined && <output aria-label="Answer">Answer: {snap.result}</output>}
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (IMPLEMENTATION_PHASES[id]) return <OperationView phase={IMPLEMENTATION_PHASES[id]} run={run} beat={beat} />
  if (EDGE_INPUTS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeView id={id} />
  </>
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>
  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>This visualizer's input: {run.input.nums.join(', ')} with ranks {run.input.left} to {run.input.right}.</p>
    <InputRow nums={run.input.nums} />
  </>
  if (id === 'expected-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SortedView run={run} />
  </>
  if (id === 'why-every-subarray') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SubarrayGrid run={run} />
  </>
  if (id === 'why-running-sum') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RunningSumChain run={run} />
  </>
  if (id === 'why-sort-ranks' || id === 'chosen-approach') return <>
    <p>{SCENE_TEXT[id]}</p>
    <GeneratedVsSorted run={run} />
  </>
  if (id === 'recompute-each-sum') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WorkCount run={run} />
  </>
  if (id === 'frontier-heap') return <>
    <p>{SCENE_TEXT[id]}</p>
    <HeapSeeds run={run} />
  </>
  if (id === 'value-search') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BoundaryCount run={run} />
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
