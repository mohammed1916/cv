// Intuition Lab for Problem 295: the same numbers as a sorted array and as two heaps. The lab keeps its own
// number list (seeded from the workspace stream) so its controls never change the step-by-step run.
import { useMemo, useState } from 'react'
import TabSwitch from '../../components/shared/TabSwitch'
import IndexedSequence from '../../components/shared/IndexedSequence'
import HeapTreeView from '../../components/shared/HeapTreeView'

const LIMIT = 100000

// Heap helpers on plain arrays. 'max' keeps the largest value at index 0, 'min' keeps the smallest.
function above(type, a, b) {
  return type === 'max' ? a > b : a < b
}

// Appends value, sifts it up, and returns the number of swaps made.
function heapPush(heap, type, value) {
  heap.push(value)
  let i = heap.length - 1
  let swaps = 0
  while (i > 0) {
    const parent = (i - 1) >> 1
    if (!above(type, heap[i], heap[parent])) break
    ;[heap[i], heap[parent]] = [heap[parent], heap[i]]
    i = parent
    swaps += 1
  }
  return swaps
}

function buildHeap(values, type) {
  const heap = []
  values.forEach(value => heapPush(heap, type, value))
  return heap
}

// Shuffles every position below the root. The roots are kept, because the median reads only the roots.
function scrambleBelowRoot(heap, seed) {
  const copy = [...heap]
  let state = seed
  const random = () => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
  for (let i = copy.length - 1; i > 1; i--) {
    const j = 1 + Math.floor(random() * i)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// The lower half takes the smaller ceil(n / 2) values, the upper half the rest.
function splitHalves(values, lowerType, upperType) {
  const sorted = [...values].sort((a, b) => a - b)
  const lowerCount = Math.ceil(sorted.length / 2)
  const lowerVals = sorted.slice(0, lowerCount)
  const upperVals = sorted.slice(lowerCount)
  return {
    sorted,
    lowerCount,
    lowerBoundary: lowerVals.length ? lowerVals[lowerVals.length - 1] : undefined,
    upperBoundary: upperVals.length ? upperVals[0] : undefined,
    lowerHeap: buildHeap(lowerVals, lowerType),
    upperHeap: buildHeap(upperVals, upperType),
  }
}

// Cost of one insert: the sorted array shifts every larger value right, the heap sifts up one path.
function insertCost(parts, value, lowerType, upperType) {
  const shifts = parts.sorted.filter(item => item > value).length
  const toLower = parts.lowerBoundary === undefined || value <= parts.lowerBoundary
  const heap = toLower ? [...parts.lowerHeap] : [...parts.upperHeap]
  const swaps = heapPush(heap, toLower ? lowerType : upperType, value)
  return { value, shifts, swaps, half: toLower ? 'lower' : 'upper', size: parts.sorted.length }
}

// The median from the two roots, but only when both roots are the boundary values. Otherwise the true median is shown for comparison.
function readMedian(parts) {
  const n = parts.sorted.length
  if (n === 0) return { text: 'No numbers yet, so there is no median.', value: undefined }
  const lowTop = parts.lowerHeap[0]
  const upTop = parts.upperHeap[0]
  const lowOk = lowTop === parts.lowerBoundary
  const upOk = parts.upperHeap.length === 0 || upTop === parts.upperBoundary
  if (lowOk && upOk) {
    const value = n % 2 ? lowTop : (lowTop + upTop) / 2
    return { text: n % 2 ? `${n} numbers (odd): the lower top ${lowTop} is the median.` : `${n} numbers (even): (${lowTop} + ${upTop}) / 2 = ${value}.`, value, ok: true }
  }
  const truth = n % 2 ? parts.sorted[(n - 1) / 2] : (parts.sorted[n / 2 - 1] + parts.sorted[n / 2]) / 2
  return { text: `A top is an outer value, so the tops cannot give the median. The true median is ${truth}.`, value: truth, ok: false }
}

function HeapPanel({ title, values, ok, boundaryNote }) {
  return <section className="p295-lab-heap" aria-label={title}>
    <h4>{title}</h4>
    {values.length === 0 ? <span className="p295-empty">empty</span>
      : <HeapTreeView values={values} markFor={index => (index === 0 ? (ok ? 'htv-node--best' : 'htv-node--current') : '')} />}
    <p className="p295-note">{values.length === 0 ? 'No values in this half.' : ok ? 'The top is the boundary value.' : boundaryNote}</p>
  </section>
}

export default function IntuitionLab({ stream }) {
  const [values, setValues] = useState(() => [...stream])
  const [lowerType, setLowerType] = useState('max')
  const [upperType, setUpperType] = useState('min')
  const [seed, setSeed] = useState(null)
  const [draft, setDraft] = useState('')
  const [probe, setProbe] = useState(null)
  const [error, setError] = useState('')

  const parts = useMemo(() => splitHalves(values, lowerType, upperType), [values, lowerType, upperType])
  const lowerView = seed === null ? parts.lowerHeap : scrambleBelowRoot(parts.lowerHeap, seed)
  const upperView = seed === null ? parts.upperHeap : scrambleBelowRoot(parts.upperHeap, seed + 1)
  const lowerOk = parts.lowerHeap.length > 0 && parts.lowerHeap[0] === parts.lowerBoundary
  const upperOk = parts.upperHeap.length === 0 || parts.upperHeap[0] === parts.upperBoundary
  const median = readMedian(parts)
  // Shuffling touches only positions below the root, so with at most two values in each heap nothing would visibly change. The button is disabled then.
  const tooSmallToScramble = parts.lowerHeap.length <= 2 && parts.upperHeap.length <= 2
  const scrambleDisabled = seed === null && tooSmallToScramble

  function insert(event) {
    event.preventDefault()
    const text = draft.trim()
    const value = Number(text)
    if (text === '' || !Number.isInteger(value)) return setError('Enter a whole number.')
    if (Math.abs(value) > LIMIT) return setError(`Use a value between -${LIMIT} and ${LIMIT}.`)
    setError('')
    setProbe(insertCost(parts, value, lowerType, upperType))
    setValues(current => [...current, value])
    setSeed(null)
    setDraft('')
  }

  return <div className="p295-lab">
    <div className="p295-controls">
      <TabSwitch label="Lower half heap type" options={[{ value: 'max', label: 'Max-heap' }, { value: 'min', label: 'Min-heap' }]} value={lowerType} onChange={setLowerType} />
      <TabSwitch label="Upper half heap type" options={[{ value: 'min', label: 'Min-heap' }, { value: 'max', label: 'Max-heap' }]} value={upperType} onChange={setUpperType} />
      <button type="button" disabled={scrambleDisabled} onClick={() => setSeed(current => (current === null ? 7 : null))}>
        {seed === null ? 'Scramble outer values' : 'Restore heap order'}
      </button>
      {scrambleDisabled && <span className="p295-note">Scramble needs a heap with at least three values.</span>}
    </div>

    <IndexedSequence label="Sorted array" length={parts.sorted.length} valueAt={index => parts.sorted[index]}
      roleAt={index => (index < parts.lowerCount ? 'lower' : 'upper')} />

    <div className="p295-two-heaps">
      <HeapPanel title={`Lower half: ${lowerType}-heap`} values={lowerView} ok={lowerOk}
        boundaryNote="The top is an outer value: the lower boundary is the largest lower number." />
      <HeapPanel title={`Upper half: ${upperType}-heap`} values={upperView} ok={upperOk}
        boundaryNote="The top is an outer value: the upper boundary is the smallest upper number." />
    </div>

    <p className={`p295-readout${median.ok === false ? ' p295-readout--warn' : ''}`}>{median.text}</p>
    {seed !== null && <p className="p295-note">Only the two roots are read by the median. The other positions were shuffled, and the readout does not change.</p>}

    <form className="p295-insert" onSubmit={insert}>
      <label>Insert a number <input type="number" value={draft} onChange={event => setDraft(event.target.value)} /></label>
      <button type="submit">Insert</button>
      {error && <span role="alert" className="p295-error">{error}</span>}
    </form>

    {probe && <div className="p295-cost" aria-label="Cost of the last insert">
      <p>Insert {probe.value} into the {probe.half} half of {probe.size} numbers.</p>
      <p><strong>Sorted array:</strong> {probe.shifts} shifts, O(n).</p>
      <p><strong>Two heaps:</strong> {probe.swaps} swaps along one path, O(log n).</p>
    </div>}

    <style>{`
      .p295-lab{display:flex;flex-direction:column;gap:12px}
      .p295-controls,.p295-insert{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
      .p295-two-heaps{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
      .p295-lab-heap h4{margin:0 0 6px;font-size:12px}
      .p295-note,.p295-empty{margin:4px 0 0;font-size:12px;color:var(--text-muted,#6b7280)}
      .p295-readout{margin:0;font-weight:600;font-size:13px}
      .p295-readout--warn{color:#b45309}
      .p295-error{color:#b91c1c;font-size:12px}
      .p295-cost p{margin:2px 0;font-size:12px}
    `}</style>
  </div>
}
