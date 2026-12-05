import { buildTrace } from './algorithm.js'
import { EDGE_CASES } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Every picture below is drawn from a trace: the fixed edge-case input, or the run the learner is viewing.
const chip = (extra = {}) => ({
  minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', ...extra,
})
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const GONE = { opacity: 0.35, textDecoration: 'line-through' }

const frameOf = (run, phase) => run.frames.find(f => f.phase === phase)
const groupsOf = run => frameOf(run, 'count')?.snapshot.counts ?? []
const byCount = groups => [...groups].sort((a, b) => a.count - b.count)

function choose(n, k) {
  let r = 1n
  for (let i = 1; i <= k; i++) r = r * BigInt(n - k + i) / BigInt(i)
  return r.toString()
}

// The input array. goneAt(index) marks positions that the removal has deleted.
function Cells({ arr, goneAt = () => false, focus = null, label = 'Input array' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((v, i) => <span key={i} style={{ ...chip(), ...(focus === v ? HOT : {}), ...(goneAt(i) ? GONE : {}) }}>{String(v)}</span>)}
  </div>
}

// Budget pips: filled pips are removals still available, faded pips are already spent.
function Budget({ total, left }) {
  const spent = total - left
  return <div aria-label="Removal budget" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Budget k = {total}:</span>
    {Array.from({ length: total }, (_, i) => <span key={i} style={{
      width: 14, height: 14, borderRadius: 7, border: '1px solid var(--border)',
      background: i < spent ? 'var(--surface)' : 'var(--primary)', opacity: i < spent ? 0.4 : 1,
    }} />)}
    <span>{left} left</span>
  </div>
}

// One column per distinct value: the stack height is its number of copies.
// removed marks deleted values, focus highlights the group being handled, blocked outlines the group that does not fit.
function Groups({ groups, removed = [], focus = null, blocked = null, label = 'Distinct values and copies' }) {
  if (!groups.length) return <small>No values counted yet.</small>
  return <div aria-label={label} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {groups.map(g => {
      const gone = removed.includes(g.value)
      const hot = focus === g.value
      return <div key={g.value} style={{
        textAlign: 'center', padding: 4, borderRadius: 6, opacity: gone ? 0.45 : 1,
        outline: blocked === g.value ? '2px solid var(--danger, #b00020)' : 'none',
      }}>
        <div style={{ fontFamily: 'monospace', fontWeight: hot ? 700 : 400 }}>{g.value}</div>
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 2, alignItems: 'center' }}>
          {Array.from({ length: g.count }, (_, i) => <span key={i} style={{
            width: 24, height: 10, borderRadius: 3, border: '1px solid var(--border)',
            background: hot ? 'var(--primary)' : 'var(--surface)',
          }} />)}
        </div>
        <small>{g.count} cop{g.count === 1 ? 'y' : 'ies'}{gone ? ', removed' : ''}</small>
      </div>
    })}
  </div>
}

// Buckets: slot c lists every value that has exactly c copies, so no sort is needed.
function Buckets({ groups, removed = [] }) {
  const max = Math.max(0, ...groups.map(g => g.count))
  return <div aria-label="Buckets by count" style={{ margin: '8px 0' }}>
    {Array.from({ length: max }, (_, i) => i + 1).map(c => {
      const here = groups.filter(g => g.count === c)
      return <div key={c} style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4, flexWrap: 'wrap' }}>
        <span style={chip({ minWidth: 64 })}>slot {c}</span>
        {here.length ? here.map(g => <span key={g.value} style={chip(removed.includes(g.value) ? GONE : {})}>{g.value}</span>) : <small>empty</small>}
      </div>
    })}
  </div>
}

function EdgeView({ edge }) {
  const run = buildTrace(edge.input)
  const done = frameOf(run, 'done').snapshot
  const blocked = frameOf(run, 'stop')?.snapshot.group?.value ?? null
  const arr = edge.input.arr
  return <>
    <p><strong>Example input</strong></p>
    <Cells arr={arr} goneAt={i => done.removedValues.includes(arr[i])} />
    <Budget total={edge.input.k} left={done.left} />
    <Groups groups={byCount(groupsOf(run))} removed={done.removedValues} blocked={blocked} />
    <p>Result: <output>{run.result}</output> distinct values remain.</p>
  </>
}

// Text scenes: a picture of the run the learner is viewing.
function RunView({ id, run }) {
  const groups = groupsOf(run)
  const ordered = byCount(groups)
  const done = frameOf(run, 'done').snapshot
  const stop = frameOf(run, 'stop')
  const arr = run.input.arr
  switch (id) {
    case 'input-output':
      return <>
        <Cells arr={arr} label="Input array" />
        <Budget total={run.input.k} left={run.input.k} />
        <p>Output: <output>{run.result}</output> distinct values remain.</p>
      </>
    case 'goal':
      return <>
        <Groups groups={groups} label="Each value and its copies" />
        <p>Erasing a value means emptying its column completely.</p>
      </>
    case 'why-count-first':
      return <>
        <Cells arr={arr} />
        <Groups groups={groups} />
      </>
    case 'why-smallest-first':
      return <>
        <Groups groups={ordered} label="Groups from smallest to largest" />
        <Budget total={run.input.k} left={done.left} />
      </>
    case 'why-stop-at-first-miss':
      return <>
        <Groups groups={ordered} removed={done.removedValues} blocked={stop?.snapshot.group?.value ?? null} />
        <Budget total={run.input.k} left={done.left} />
      </>
    case 'alt-brute-force':
      return <>
        <Cells arr={arr} goneAt={i => i < run.input.k} label="One candidate deletion" />
        <p>This marks one of C({arr.length}, {run.input.k}) = {choose(arr.length, run.input.k)} possible choices: delete the first k positions.</p>
      </>
    case 'alt-min-heap':
      return <>
        <Groups groups={ordered} focus={ordered[0]?.value ?? null} label="Heap order: smallest group pops first" />
        <p>The smallest group sits at the top of the heap, ready to pop.</p>
      </>
    case 'alt-bucket-count':
      return <Buckets groups={groups} />
    case 'choose-sort-counts':
      return <>
        <Groups groups={ordered} removed={done.removedValues} label="Sorted counts" />
        <Budget total={run.input.k} left={done.left} />
      </>
    default:
      return null
  }
}

// Implementation scenes: the state recorded in the trace frame the beat points at.
function StepView({ id, run, beat }) {
  const frame = beat?.step
  if (!frame) return null
  const s = frame.snapshot
  const arr = run.input.arr
  const removed = s.removedValues ?? []
  const groups = groupsOf(run)
  const total = run.input.k
  switch (id) {
    case 'setup':
      return <>
        <Cells arr={arr} label="Input array before counting" />
        <Budget total={total} left={total} />
      </>
    case 'tally':
      return <>
        <Cells arr={arr} />
        <Groups groups={groups} />
      </>
    case 'sort-counts':
      return <Groups groups={byCount(groups)} label="Counts after sorting" />
    case 'remove-group':
      return <>
        <Cells arr={arr} goneAt={i => removed.includes(arr[i])} />
        <Groups groups={byCount(groups)} removed={removed} focus={s.group?.value ?? null} />
        <Budget total={total} left={s.left} />
      </>
    case 'stop-early':
      return <>
        <Groups groups={byCount(groups)} removed={removed} blocked={s.group?.value ?? null} />
        <Budget total={total} left={s.left} />
      </>
    case 'return-count':
      return <>
        <Cells arr={arr} goneAt={i => removed.includes(arr[i])} />
        <Groups groups={byCount(groups)} removed={removed} />
        <p>Distinct values left: <output>{s.result}</output></p>
      </>
    default:
      return null
  }
}

const IMPLEMENTATION_IDS = ['setup', 'tally', 'sort-counts', 'remove-group', 'stop-early', 'return-count']

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES[scene.id]
  const id = scene.id
  let visual = null
  if (edge) visual = <EdgeView edge={edge} />
  else if (IMPLEMENTATION_IDS.includes(id)) visual = <StepView id={id} run={run} beat={beat} />
  else if (run) visual = <RunView id={id} run={run} />
  return <>
    {visual}
    <p>{beat?.narration}</p>
  </>
}
