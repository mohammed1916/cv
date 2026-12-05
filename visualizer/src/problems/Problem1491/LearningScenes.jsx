// Scenes for the guided story. Pictures come from the same data the walkthrough and the tests use.
import { EDGE_CASES, OPERATION_PHASE, getLearningSteps, removedIndices, edgeTrace } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

// Scenes that describe one general rule use the run's own input. Scenes that need a repeated extreme use this authored input.
const REPEATED_MINIMUM = EDGE_CASES['edge-repeated-minimum'].salary
const sourceOf = run => run?.input?.salary ?? REPEATED_MINIMUM
const TONE = { out: '#fca5a5', keep: '#7dd3fc', extreme: '#fde68a' }
const cell = { border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'right', fontFamily: 'monospace' }

function Bars({ salary, index = null, removed = [], label }) {
  const top = Math.max(...salary)
  return <div role="img" aria-label={label} style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140 }}>
    {salary.map((value, i) => <div key={i} data-index={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
      <div style={{
        width: '100%', height: `${(value / top) * 110}px`, boxSizing: 'border-box',
        background: removed.includes(i) ? '#fca5a5' : '#7dd3fc',
        border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
      }} />
      <small style={{ fontFamily: 'monospace' }}>{value}</small>
    </div>)}
  </div>
}

// A row of values. tones colour each value, tags print a short label under it.
function Chips({ values, tones = [], tags = [], label }) {
  return <div role="img" aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {values.map((value, i) => {
      const tone = tones[i]
      return <div key={i} data-index={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 56 }}>
        <span style={{
          fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)',
          background: TONE[tone] ?? 'var(--surface)', color: TONE[tone] ? '#111' : 'var(--text)',
        }}>{value}</span>
        <small>{tags[i] ?? ''}</small>
      </div>
    })}
  </div>
}

function EdgeScene({ scene }) {
  const { salary, answer } = EDGE_CASES[scene.id]
  const trace = edgeTrace(scene.id)
  return <>
    <Bars salary={salary} removed={removedIndices(salary)} label={`${scene.title} example`} />
    <p>Red bars are removed. Remaining average: <output aria-label="Answer">{trace.result}</output>{trace.result === answer ? '' : ' (check the example)'}</p>
  </>
}

function OperationScene({ scene, beat, run }) {
  const step = beat?.step
  if (!step || !run) return <p role="status">Enter valid input to see this operation.</p>
  const phase = OPERATION_PHASE[scene.id]
  return <>
    <Bars salary={run.input.salary} index={step.snapshot?.index ?? null} removed={phase === 'done' ? removedIndices(run.input.salary) : []} label={`${scene.title} state`} />
    <p role="status">{step.message}</p>
  </>
}

// Input and output: the bars of the run's salaries, with the two removed values in red and the answer below.
function InputOutputVisual({ run }) {
  const salary = sourceOf(run)
  const trace = buildTrace({ salary })
  return <figure style={{ margin: '8px 0' }}>
    <Bars salary={salary} removed={removedIndices(salary)} label="Input salaries with removed values" />
    <figcaption>Output: <output aria-label="Answer">{trace.result}</output> (red bars are removed).</figcaption>
  </figure>
}

// Expected answer: every value is shown, two are struck out, and the rest are summed and divided by their count.
function ExpectedAnswerVisual({ run }) {
  const salary = sourceOf(run)
  const removed = removedIndices(salary)
  const kept = salary.filter((_, i) => !removed.includes(i))
  const sum = kept.reduce((a, b) => a + b, 0)
  return <figure style={{ margin: '8px 0' }}>
    <Chips values={salary} tones={salary.map((_, i) => removed.includes(i) ? 'out' : 'keep')} tags={salary.map((_, i) => removed.includes(i) ? 'removed' : 'kept')} label="Salaries with removed values marked" />
    <p>Kept values sum to {sum} across {kept.length} salaries, so the answer is {sum} / {kept.length} = {sum / kept.length}.</p>
  </figure>
}

// One of each: the repeated lowest value loses only the first copy, and the second copy stays.
function OneOfEachVisual() {
  const salary = REPEATED_MINIMUM
  const removed = removedIndices(salary)
  return <figure style={{ margin: '8px 0' }}>
    <Chips values={salary} tones={salary.map((_, i) => removed.includes(i) ? 'out' : 'keep')} tags={salary.map((_, i) => removed.includes(i) ? 'removed' : 'kept')} label="Repeated minimum with one copy removed" />
    <figcaption>Only one 3000 leaves, so the second 3000 is still averaged.</figcaption>
  </figure>
}

// One pass: each scan step shows the value and the running lowest, highest and total.
function ScanTable({ salary }) {
  const frames = buildTrace({ salary }).frames.filter(frame => frame.phase === 'scan')
  return <table aria-label="Running values in one scan" style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <thead><tr>{['Salary', 'Lowest', 'Highest', 'Total'].map(head => <th key={head} style={cell}>{head}</th>)}</tr></thead>
    <tbody>{frames.map((frame, i) => {
      const snap = frame.snapshot
      const prev = i > 0 ? frames[i - 1].snapshot : null
      const bold = key => (prev && prev[key] !== snap[key] ? 700 : 400)
      return <tr key={i}>
        <td style={cell}>{snap.value}</td>
        <td style={{ ...cell, fontWeight: bold('lowest') }}>{snap.lowest}</td>
        <td style={{ ...cell, fontWeight: bold('highest') }}>{snap.highest}</td>
        <td style={{ ...cell, fontWeight: bold('total') }}>{snap.total}</td>
      </tr>
    })}</tbody>
  </table>
}

function OnePassVisual({ run }) {
  return <figure style={{ margin: '8px 0' }}>
    <ScanTable salary={sourceOf(run)} />
    <figcaption>Bold cells changed on that step. Each salary is read once.</figcaption>
  </figure>
}

// Subtract instead of rebuilding: the total is split into lowest, middle and highest segments.
function SubtractVisual({ run }) {
  const salary = sourceOf(run)
  const snap = buildTrace({ salary }).frames.at(-1).snapshot
  const { lowest, highest, total } = snap
  const middle = total - lowest - highest
  const segments = [
    { label: `lowest ${lowest}`, width: lowest, tone: 'out' },
    { label: `middle ${middle}`, width: middle, tone: 'keep' },
    { label: `highest ${highest}`, width: highest, tone: 'out' },
  ]
  return <figure style={{ margin: '8px 0' }}>
    <div role="img" aria-label={`Total ${total} split into lowest, middle and highest`} style={{ display: 'flex', height: 36, border: '1px solid var(--border)' }}>
      {segments.map(seg => <div key={seg.label} style={{ width: `${(seg.width / total) * 100}%`, background: TONE[seg.tone], color: '#111', fontFamily: 'monospace', fontSize: 12, overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{seg.label}</div>)}
    </div>
    <figcaption>Total {total} minus lowest {lowest} minus highest {highest} leaves {middle}.</figcaption>
  </figure>
}

// Divide by what remains: only the middle values are shown, and their count is the divisor.
function DivideVisual({ run }) {
  const salary = sourceOf(run)
  const removed = removedIndices(salary)
  const kept = salary.filter((_, i) => !removed.includes(i))
  const sum = kept.reduce((a, b) => a + b, 0)
  return <figure style={{ margin: '8px 0' }}>
    <Chips values={kept} tones={kept.map(() => 'keep')} label="Middle values that remain" />
    <p>Sum {sum} divided by {kept.length} remaining values gives <output aria-label="Answer">{sum / kept.length}</output>.</p>
  </figure>
}

// Sort and slice: the sorted copy is shown, with the first and last entries removed.
function SortVisual({ run }) {
  const salary = sourceOf(run)
  const sorted = [...salary].sort((a, b) => a - b)
  const last = sorted.length - 1
  const tones = sorted.map((_, i) => (i === 0 || i === last ? 'out' : 'keep'))
  return <figure style={{ margin: '8px 0' }}>
    <Chips values={salary} label="Salaries in input order" />
    <Chips values={sorted} tones={tones} tags={sorted.map((_, i) => (i === 0 || i === last ? 'removed' : ''))} label="Salaries after sorting" />
    <figcaption>Sorting puts the extremes at the ends, but it reorders the whole list first.</figcaption>
  </figure>
}

// Two scans: the first finds the extremes, the second adds the values and skips one copy of each.
function TwoScansVisual({ run }) {
  const salary = sourceOf(run)
  const removed = removedIndices(salary)
  const { lowest, highest } = buildTrace({ salary }).frames.at(-1).snapshot
  const kept = salary.filter((_, i) => !removed.includes(i))
  return <figure style={{ margin: '8px 0' }}>
    <Chips values={salary} tones={salary.map((value) => (value === lowest || value === highest ? 'extreme' : 'plain'))} tags={salary.map((value) => (value === lowest ? 'min' : value === highest ? 'max' : ''))} label="First scan finds the extremes" />
    <Chips values={salary} tones={salary.map((_, i) => (removed.includes(i) ? 'out' : 'keep'))} tags={salary.map((_, i) => (removed.includes(i) ? 'skip' : 'add'))} label="Second scan skips one copy of each extreme" />
    <p>The second scan adds {kept.join(' + ')} = {kept.reduce((a, b) => a + b, 0)}.</p>
  </figure>
}

// Filter every extreme: a filter drops both copies of a repeated minimum, so the average uses the wrong list.
function FilterAllVisual() {
  const salary = REPEATED_MINIMUM
  const { lowest, highest } = buildTrace({ salary }).frames.at(-1).snapshot
  const kept = salary.filter(value => value !== lowest && value !== highest)
  const wrong = kept.length ? kept.reduce((a, b) => a + b, 0) / kept.length : null
  const correct = buildTrace({ salary }).result
  return <figure style={{ margin: '8px 0' }}>
    <Chips values={salary} tones={salary.map(value => (value === lowest || value === highest ? 'out' : 'keep'))} tags={salary.map(value => (value === lowest || value === highest ? 'filtered' : 'kept'))} label="Filter removes every copy of the extremes" />
    <p>The filter keeps {kept.join(', ')}, giving {wrong === null ? 'nothing to average' : wrong}. Removing one copy of each gives {correct}.</p>
  </figure>
}

// Chosen approach: the stream of salaries with the running extremes under each one.
function ChosenVisual({ run }) {
  const salary = sourceOf(run)
  const frames = buildTrace({ salary }).frames.filter(frame => frame.phase === 'scan')
  return <figure style={{ margin: '8px 0' }}>
    <Chips values={salary} tags={frames.map(frame => `${frame.snapshot.lowest}/${frame.snapshot.highest}`)} label="Running lowest and highest after each salary" />
    <figcaption>Each tag shows the running lowest and highest after that salary. One scan provides every tag.</figcaption>
  </figure>
}

const TEXT_VISUALS = {
  'input-output': InputOutputVisual,
  'expected-answer': ExpectedAnswerVisual,
  'one-of-each': OneOfEachVisual,
  'intuition-one-pass': OnePassVisual,
  'intuition-subtract': SubtractVisual,
  'intuition-divide': DivideVisual,
  'approach-sort': SortVisual,
  'approach-two-scans': TwoScansVisual,
  'approach-filter-all': FilterAllVisual,
  'chosen-one-pass': ChosenVisual,
}

export default function LearningScenes({ scene, beat, run }) {
  if (EDGE_CASES[scene.id]) return <EdgeScene scene={scene} />
  if (OPERATION_PHASE[scene.id]) return <OperationScene scene={scene} beat={beat} run={run} />
  const Visual = TEXT_VISUALS[scene.id]
  if (Visual) return <Visual run={run} />
  return <p>{beat?.narration}</p>
}
