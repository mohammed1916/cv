// Scenes for the guided story. Pictures come from the run (run.input, step snapshots) or from a fixed edge-case input.
export { getLearningSteps } from './learningSteps'

const cellStyle = hot => ({
  display: 'inline-block', minWidth: 34, margin: 2, padding: '4px 6px', borderRadius: 6, textAlign: 'center',
  fontFamily: 'monospace', border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// Prefix XORs: pre[0] = 0 and pre[i + 1] = pre[i] XOR arr[i].
const prefixOf = arr => {
  const pre = [0]
  arr.forEach((x, i) => pre.push(pre[i] ^ x))
  return pre
}

// XOR of arr[from..to-1].
const xorOf = (arr, from, to) => {
  let x = 0
  for (let t = from; t < to; t++) x ^= arr[t]
  return x
}

// Pairs p < q of prefix positions with equal values. Segment p..q-1 XORs to 0 and adds q - p - 1 triples.
const matchingPairs = pre => {
  const pairs = []
  for (let p = 0; p < pre.length; p++) for (let q = p + 1; q < pre.length; q++) {
    if (pre[p] === pre[q]) pairs.push({ p, q, add: q - p - 1 })
  }
  return pairs
}

// Number of index triples i < j <= k, the work the brute-force approach checks.
const tripleCount = n => {
  let total = 0
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) total += n - j
  return total
}

// A row of cells. `hot` picks highlighted cells; `caption` labels each cell.
function Track({ label, values, hot = () => false, caption = index => index }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 2, margin: '6px 0' }}>
    {values.map((value, index) => <span key={index} style={cellStyle(hot(index))}>
      <small>{caption(index)}</small><br />{String(value)}
    </span>)}
  </div>
}

// Horizontal bars that compare two or more amounts of work from the same input.
function CompareBars({ rows }) {
  const max = Math.max(1, ...rows.map(row => row.value))
  return <div aria-label="Work comparison" style={{ margin: '6px 0' }}>
    {rows.map(row => <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
      <span style={{ minWidth: 170 }}>{row.label}</span>
      <span style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface)' }}>
        <span style={{ display: 'block', width: `${(row.value / max) * 100}%`, minWidth: 2, height: 12, borderRadius: 4, background: 'var(--primary)' }} />
      </span>
      <output>{row.value}</output>
    </div>)}
  </div>
}

// Shows the input, its prefix XORs, and the matching prefix pairs with the triples each one adds.
function PairsVisual({ input }) {
  const pre = prefixOf(input)
  const pairs = matchingPairs(pre)
  const paired = new Set(pairs.flatMap(({ p, q }) => [p, q]))
  const total = pairs.reduce((sum, pair) => sum + pair.add, 0)
  return <>
    <Track label="Input values" values={input} />
    <Track label="Prefix XORs" values={pre} caption={index => `pre ${index}`} hot={index => paired.has(index)} />
    {pairs.length
      ? <ul>{pairs.map(({ p, q, add }) => <li key={`${p}-${q}`}>pre {p} and pre {q} both equal {pre[p]}, so segment {p} to {q - 1} XORs to 0 and adds {add}.</li>)}</ul>
      : <p>No two prefix values match, so no pair adds any triples.</p>}
    <p>Total from matching pairs: {total}</p>
  </>
}

// Trace frame: the segment being checked, the prefix pair it compares, and the split positions it adds.
function StepVisual({ id, step, run }) {
  const snap = step.snapshot
  const arr = snap.arr ?? run.input
  const { pre, a, c, match, total } = snap
  const inSegment = index => a !== null && c !== null && index >= a && index <= c

  if (id === 'build-prefix') return <>
    <Track label="Input values" values={arr} hot={index => index === pre.length - 2} />
    <Track label="Prefix XORs so far" values={pre} caption={index => `pre ${index}`} hot={index => index === pre.length - 1} />
  </>

  if (id === 'choose-start') return <>
    <Track label="Input values" values={arr} hot={index => index === a} />
    <Track label="Prefix XORs" values={pre} caption={index => `pre ${index}`} hot={index => index === a} />
    <p>The start is {a}.</p>
  </>

  if (id === 'check-pair') return <>
    <Track label="Input values" values={arr} hot={inSegment} />
    <Track label="Prefix XORs" values={pre} caption={index => `pre ${index}`} hot={index => index === a || index === c + 1} />
    <p>{match ? `Segment ${a} to ${c} XORs to 0, so pre ${a} and pre ${c + 1} match.` : `Segment ${a} to ${c} is not 0, so pre ${a} and pre ${c + 1} differ.`}</p>
  </>

  if (id === 'count-middles') {
    const splits = a !== null && c !== null ? Array.from({ length: Math.max(0, c - a) }, (_, index) => a + 1 + index) : []
    return <>
      <Track label="Input values" values={arr} hot={inSegment} />
      <Track label="Middle splits" values={splits} caption={index => `split ${splits[index]}`} hot={() => true} />
      <p>{c - a} middle splits are added, bringing the total to {total}.</p>
    </>
  }

  if (id === 'report-answer') return <>
    <Track label="Final prefix XORs" values={pre} caption={index => `pre ${index}`} />
    <p>Total number of triples: {total}.</p>
  </>

  return null
}

// Scenes without a trace step: the sample triple, the comparison of approaches, and the grouped prefix values.
function TextVisual({ id, run }) {
  const arr = run.input
  const n = arr.length
  const pre = prefixOf(arr)
  const hasTriple = n >= 2
  // Sample triple from the current input: i = 0, j = 1, k = n - 1.
  const j = 1
  const k = n - 1
  const left = hasTriple ? xorOf(arr, 0, j) : 0
  const right = hasTriple ? xorOf(arr, j, k + 1) : 0

  if (id === 'input-output') return <>
    <Track label="Input values" values={arr} caption={index => `arr ${index}`} />
    <p>Answer for this input: <output>{run.result}</output></p>
  </>

  if (id === 'triple-meaning') {
    if (!hasTriple) return <p>An input with one value has no triple.</p>
    return <>
      <Track label="Sample triple" values={arr} caption={index => (index < j ? 'left' : 'right')} hot={index => index < j} />
      <p>Sample with i = 0, j = 1, k = {k}: left part XOR is {left} and right part XOR is {right}.</p>
    </>
  }

  if (id === 'xor-segment') {
    if (!hasTriple) return null
    return <>
      <Track label="Prefix XORs" values={pre} caption={index => `pre ${index}`} hot={index => index === 0 || index === j || index === k + 1} />
      <p>Left part = pre 0 XOR pre {j} = {pre[0]} XOR {pre[j]} = {left}.</p>
      <p>Right part = pre {j} XOR pre {k + 1} = {pre[j]} XOR {pre[k + 1]} = {right}.</p>
    </>
  }

  if (id === 'zero-means-equal') {
    if (!hasTriple) return null
    return <>
      <p>Left {left} XOR right {right} = {left ^ right}. {left === right ? 'The two parts are equal, and the combined XOR is 0.' : 'The parts differ, and the combined XOR is not 0.'}</p>
    </>
  }

  if (id === 'middle-count') {
    const first = run.frames.find(frame => frame.phase === 'count')
    if (!first) return <p>This input has no matching pair, so no middle splits are counted.</p>
    const { a, c } = first.snapshot
    const splits = Array.from({ length: c - a }, (_, index) => a + 1 + index)
    return <>
      <Track label="Middle splits" values={splits} caption={index => `split ${splits[index]}`} hot={() => true} />
      <p>Matching pair at {a} and {c + 1} gives {c - a} splits.</p>
    </>
  }

  if (id === 'brute-force') return <CompareBars rows={[
    { label: 'Triples checked (brute force)', value: tripleCount(n) },
    { label: 'Prefix pairs checked', value: (n * (n - 1)) / 2 },
  ]} />

  if (id === 'prefix-pairs') return <>
    <Track label="Prefix XORs" values={pre} caption={index => `pre ${index}`} />
    <CompareBars rows={[
      { label: 'Pairs compared', value: (n * (n - 1)) / 2 },
      { label: 'Matching pairs', value: matchingPairs(pre).length },
    ]} />
  </>

  if (id === 'chosen-approach') return <PairsVisual input={arr} />

  if (id === 'grouped-prefix') {
    const groups = new Map()
    pre.forEach((value, index) => groups.set(value, [...(groups.get(value) ?? []), index]))
    return <ul aria-label="Prefix values grouped">
      {[...groups.entries()].map(([value, positions]) => <li key={value}>
        value {value}: positions {positions.join(', ')}
      </li>)}
    </ul>
  }

  return null
}

export default function LearningScenes({ scene, beat, run }) {
  const { step, edge } = beat ?? {}
  const id = scene?.id
  let visual = null
  if (edge) visual = <div aria-label="Example input"><PairsVisual input={edge.input} /></div>
  else if (step) visual = <StepVisual id={id} step={step} run={run} />
  else if (id && run) visual = <TextVisual id={id} run={run} />

  return <>
    <p>{beat?.narration}</p>
    {visual}
  </>
}
