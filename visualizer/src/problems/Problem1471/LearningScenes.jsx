import { buildTrace } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const chip = { minWidth: 40, padding: '3px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }
const row = { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-start' }
const dim = { color: 'var(--text-dim)' }

// Input for the tie scene when the user's own run has no equal-distance pair.
const TIE_INPUT = EDGE_CASES.find(c => c.id === 'equal-distance-tie').input

const medianOf = run => run.frames.find(f => f.phase === 'median')?.snapshot.median
const rankedOf = run => run.frames.find(f => f.phase === 'rank')?.snapshot.ranked ?? []
// Same order as the solver: larger distance first, then larger value.
const isStronger = (a, b) => (a.distance !== b.distance ? a.distance > b.distance : a.value > b.value)
const strengthOf = (values, median) => values.map(value => ({ value, distance: Math.abs(value - median) }))

// A row of value cells. Each cell can be highlighted, dimmed, or carry a small note under it.
function Cells({ label, cells }) {
  return <div style={{ display: 'grid', gap: 4 }}>
    <small style={dim}>{label}</small>
    <div role="list" aria-label={label} style={row}>
      {cells.map((cell, i) => <span key={i} role="listitem" style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <span style={{ ...chip, borderColor: cell.hot ? 'var(--primary)' : 'var(--border)', borderWidth: cell.hot ? 2 : 1, fontWeight: cell.hot ? 700 : 400, opacity: cell.dim ? 0.4 : 1 }}>{cell.value}</span>
        {cell.note && <small style={{ ...dim, fontSize: '0.75em' }}>{cell.note}</small>}
      </span>)}
    </div>
  </div>
}

// One bar per value, its length proportional to distance from the median.
// on(item, index) marks the entries that are kept; the rest are dimmed once any are kept.
function DistanceBars({ label, items, median, on = () => false }) {
  const max = Math.max(1, ...items.map(item => item.distance))
  const anyOn = items.some(on)
  return <div style={{ display: 'grid', gap: 4 }}>
    <small style={dim}>{label}</small>
    <div role="list" aria-label={label} style={{ display: 'grid', gap: 3 }}>
      {items.map((item, i) => {
        const kept = on(item, i)
        return <div key={i} role="listitem" style={{ display: 'grid', gridTemplateColumns: '56px 1fr 120px', alignItems: 'center', gap: 6, opacity: anyOn && !kept ? 0.45 : 1 }}>
          <span style={{ fontFamily: 'monospace', color: 'var(--text)', fontWeight: kept ? 700 : 400 }}>{item.value}</span>
          <span style={{ display: 'block', height: 10, borderRadius: 4, border: '1px solid var(--border)', background: kept ? 'var(--primary)' : 'var(--surface2)', width: `${(item.distance / max) * 100}%`, minWidth: 2 }} />
          <small style={dim}>|{item.value} - {median}| = {item.distance}</small>
        </div>
      })}
    </div>
  </div>
}

// A small example scene: the fixed input, its ranking by distance, and the answer it gives.
function EdgeView({ edge }) {
  const run = buildTrace(edge.input)
  const median = medianOf(run)
  return <div style={{ display: 'grid', gap: 10 }}>
    <Cells label="Example input" cells={edge.input.arr.map(value => ({ value }))} />
    <p style={{ color: 'var(--text)' }}>k = {edge.input.k}. Lower median = <strong>{median}</strong>.</p>
    <DistanceBars label="Ranked by distance from the median" items={rankedOf(run)} median={median} on={(item, i) => i < edge.input.k} />
    <Cells label="Answer" cells={run.result.map(value => ({ value, hot: true }))} />
  </div>
}

// The trace state for the frame this beat describes, drawn from the user's own run.
function FrameView({ run, step }) {
  const { sorted = [], median, medianIndex, ranked = [], chosen = [] } = step.snapshot
  const hasSorted = sorted.length > 0
  const values = hasSorted ? sorted : run.input.arr
  return <div style={{ display: 'grid', gap: 10 }}>
    <Cells label={hasSorted ? 'Sorted copy' : 'Input values'} cells={values.map((value, i) => ({
      value,
      hot: hasSorted && i === medianIndex,
      note: hasSorted ? (i === medianIndex ? 'median' : String(i)) : String(i),
    }))} />
    {median !== null && median !== undefined && <p style={{ color: 'var(--text)' }}>Median = <strong>{median}</strong></p>}
    {ranked.length > 0 && <DistanceBars label="Ranked by strength" items={ranked} median={median}
      on={item => chosen.includes(item.value)} />}
    {chosen.length > 0 && <Cells label={`Chosen (k = ${run.input.k})`} cells={chosen.map(value => ({ value, hot: true }))} />}
  </div>
}

// Text-first concept scenes now draw their point from the user's run.
function InputOutput({ run }) {
  return <div style={{ display: 'grid', gap: 10 }}>
    <Cells label="Input arr, with index" cells={run.input.arr.map((value, i) => ({ value, note: String(i) }))} />
    <p style={{ color: 'var(--text)' }}>k = {run.input.k}</p>
    <Cells label="Output: the k strongest, in strength order" cells={run.result.map(value => ({ value, hot: true }))} />
  </div>
}

function StrengthMeaning({ run }) {
  return <DistanceBars label="Strength = distance from the median" items={rankedOf(run)} median={medianOf(run)}
    on={(item, i) => i < run.input.k} />
}

function MedianAnchor({ run }) {
  const sorted = run.frames.find(f => f.phase === 'sort').snapshot.sorted
  const medianIndex = run.frames.find(f => f.phase === 'median').snapshot.medianIndex
  return <div style={{ display: 'grid', gap: 10 }}>
    <Cells label="Sorted values" cells={sorted.map((value, i) => ({ value, hot: i === medianIndex, note: i === medianIndex ? 'median' : String(i) }))} />
    <p style={{ color: 'var(--text)' }}>The lower median is at index {medianIndex} of {sorted.length} sorted values. Every distance is measured from this one value.</p>
  </div>
}

function DistanceStrength({ run }) {
  const median = medianOf(run)
  return <DistanceBars label="Each input value's distance from the median" items={strengthOf(run.input.arr, median)} median={median} />
}

// Uses the user's run when it has two values at equal distance, otherwise the authored tie example.
function TieBreak({ run }) {
  const findPair = r => {
    const ranked = rankedOf(r)
    for (let i = 0; i < ranked.length - 1; i++) {
      if (ranked[i].distance === ranked[i + 1].distance && ranked[i].value !== ranked[i + 1].value) return [ranked[i].value, ranked[i + 1].value]
    }
    return null
  }
  const own = findPair(run)
  const source = own ? run : buildTrace(TIE_INPUT)
  const pair = own ?? findPair(source)
  const median = medianOf(source)
  const distance = Math.abs(pair[0] - median)
  return <div style={{ display: 'grid', gap: 10 }}>
    <DistanceBars label="Ranked: equal distances put the larger value first" items={rankedOf(source)} median={median}
      on={item => pair.includes(item.value)} />
    <p style={{ color: 'var(--text)' }}>{pair[0]} and {pair[1]} are both {distance} from {median}. The larger one, {Math.max(...pair)}, ranks first.</p>
  </div>
}

function BruteForceCount({ run }) {
  const median = medianOf(run)
  const { k } = run.input
  const items = strengthOf(run.input.arr, median)
  // Same beats rule as the solver: a strictly stronger value, or an equal earlier copy.
  const beats = (other, otherIndex, item, index) => isStronger(other, item) || (other.value === item.value && otherIndex < index)
  return <div style={{ display: 'grid', gap: 10 }}>
    <Cells label="Stronger values counted for each entry" cells={items.map((item, i) => {
      const count = items.filter((other, j) => j !== i && beats(other, j, item, i)).length
      return { value: item.value, note: `${count} stronger`, hot: count < k }
    })} />
    <p style={{ color: 'var(--text)' }}>Highlighted entries have fewer than k = {k} stronger values, so they are kept.</p>
  </div>
}

// Scans the input once and keeps the k strongest seen so far. The weakest kept value is the root.
function HeapOfK({ run }) {
  const median = medianOf(run)
  const { k } = run.input
  const strongestFirst = (a, b) => (isStronger(a, b) ? -1 : isStronger(b, a) ? 1 : 0)
  let kept = []
  const rows = run.input.arr.map(value => {
    kept = [...kept, { value, distance: Math.abs(value - median) }].sort(strongestFirst).slice(0, k)
    return { value, full: kept.length === k, weakestFirst: [...kept].reverse() }
  })
  return <div style={{ display: 'grid', gap: 8 }}>
    <p style={{ color: 'var(--text)' }}>Heap size k = {k}. The root is the weakest kept value, so a new value only enters when it is stronger than the root.</p>
    {rows.map((rowItem, i) => <Cells key={i} label={`After scanning ${rowItem.value}`} cells={rowItem.weakestFirst.map((item, j) => ({
      value: item.value, hot: rowItem.full && j === 0, note: rowItem.full && j === 0 ? 'root' : '',
    }))} />)}
  </div>
}

// One partition pass around the first value. Stronger values gather on one side of the pivot.
function QuickselectPass({ run }) {
  const median = medianOf(run)
  const [pivot, ...rest] = run.input.arr
  const pivotItem = { value: pivot, distance: Math.abs(pivot - median) }
  const items = rest.map(value => ({ value, distance: Math.abs(value - median) }))
  const stronger = items.filter(item => isStronger(item, pivotItem))
  const weaker = items.filter(item => !isStronger(item, pivotItem))
  return <div style={{ display: 'grid', gap: 8 }}>
    <p style={{ color: 'var(--text)' }}>One partition pass, with the first value as the pivot. Values stronger than the pivot gather on one side.</p>
    <Cells label="Stronger than pivot" cells={stronger.map(item => ({ value: item.value, hot: true }))} />
    <Cells label="Pivot" cells={[{ value: pivot, hot: true, note: `distance ${pivotItem.distance}` }]} />
    <Cells label="Weaker or equal to pivot" cells={weaker.map(item => ({ value: item.value }))} />
  </div>
}

function SortByStrength({ run }) {
  const { k } = run.input
  return <div style={{ display: 'grid', gap: 10 }}>
    <DistanceBars label="Sorted by distance, then by value" items={rankedOf(run)} median={medianOf(run)} on={(item, i) => i < k} />
    <p style={{ color: 'var(--text)' }}>The first {k} entries are kept, and the rest are dropped.</p>
  </div>
}

const CONCEPT_SCENES = {
  'input-output': InputOutput,
  'strength-meaning': StrengthMeaning,
  'median-anchor': MedianAnchor,
  'distance-strength': DistanceStrength,
  'tie-break': TieBreak,
  'brute-force-count': BruteForceCount,
  'heap-of-k': HeapOfK,
  'quickselect': QuickselectPass,
  'sort-by-strength': SortByStrength,
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES.find(c => c.id === scene.id)
  if (edge) return <EdgeView edge={edge} />
  if (beat?.step) return <FrameView run={run} step={beat.step} />
  const Scene = CONCEPT_SCENES[scene.id]
  if (Scene && run) return <Scene run={run} />
  return <p style={{ color: 'var(--text)' }}>{beat?.narration}</p>
}
