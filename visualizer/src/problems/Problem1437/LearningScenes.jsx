import { EDGE_CASES, IMPLEMENTATION_KINDS, edgeRun, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

// Authored fallback for text scenes when no run is supplied. It is not a LeetCode example.
const DEMO = { nums: [1, 0, 0, 1, 0, 1], k: 2 }

// Text scenes that also draw the current run (or the authored fallback above).
const CONCEPT_SCENES = [
  'input-output', 'goal', 'neighbours-suffice', 'index-difference', 'remember-latest',
  'brute-force-pairs', 'window-check', 'collect-positions', 'choose-last',
]

const TONES = {
  plain: { background: 'var(--surface)', color: 'var(--text-dim)' },
  one: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  range: { background: 'var(--surface)', color: 'var(--text)', outline: '1px dashed var(--primary)', outlineOffset: -2 },
  short: { background: 'var(--danger, #b3261e)', color: '#fff', fontWeight: 700 },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, outline: '3px solid var(--text)', outlineOffset: 1 },
}
const INK = { color: 'var(--text)' }
const DIM = { color: 'var(--text-dim)' }
const COLUMN = { display: 'grid', gap: 8 }
const CARD = { border: '1px solid var(--border)', borderRadius: 8, padding: 8, background: 'var(--surface)', color: 'var(--text)' }
const CHIP = { fontFamily: 'monospace', padding: '2px 6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }

// Positions holding a one, in order.
const onesAt = nums => nums.flatMap((x, i) => (x === 1 ? [i] : []))

// Zero runs strictly between neighbouring ones. Each span is {from, to, short}; short means fewer than k zeros.
function gapSpans(nums, k) {
  const ones = onesAt(nums)
  return ones.slice(1).map((p, j) => ({ from: ones[j] + 1, to: p - 1, short: p - ones[j] - 1 < k }))
}

// One cell per array position. Each cell gets a tone and a tag (its index, or a label such as "last 1").
function cellsFor(nums, { active = -1, last = null, spans = [] } = {}) {
  return nums.map((value, index) => {
    const span = spans.find(s => index >= s.from && index <= s.to)
    let tone = value === 1 ? 'one' : 'plain'
    if (span) tone = span.short ? 'short' : 'range'
    if (index === active) tone = 'active'
    return { value, tone, tag: index === last ? 'last 1' : String(index) }
  })
}

// The array as a row of boxes, with a key underneath.
function CellRow({ cells, label }) {
  return <div style={COLUMN}>
    <div role="group" aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      {cells.map((cell, index) => <div key={index} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <span style={{
          width: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 0', borderRadius: 6,
          border: '1px solid var(--border)', ...TONES[cell.tone],
        }}>{cell.value}</span>
        <small style={{ ...DIM, fontSize: 10 }}>{cell.tag}</small>
      </div>)}
    </div>
    <small style={DIM}>Dark box: a one. Dashed box: a zero between two ones. Red box: a gap too short for k. Outlined box: the position being read.</small>
  </div>
}

// Each neighbouring pair with its zero count. The scan stops at the first short gap, so later pairs are not checked.
function GapList({ nums, k }) {
  const ones = onesAt(nums)
  if (ones.length < 2) {
    return <p style={INK}>{ones.length === 0 ? 'There are no ones, so there are no pairs to measure.' : 'There is one 1, so there is no neighbour to measure against.'}</p>
  }
  const rows = []
  let stopped = false
  for (let j = 1; j < ones.length && !stopped; j++) {
    const zeros = ones[j] - ones[j - 1] - 1
    rows.push({ from: ones[j - 1], to: ones[j], zeros, short: zeros < k })
    if (zeros < k) stopped = true
  }
  const skipped = ones.length - 1 - rows.length
  return <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text)' }}>
    {rows.map(row => <li key={row.to}>Ones at {row.from} and {row.to}: {row.zeros} zeros, {row.short ? 'too few' : 'enough'} for k = {k}.</li>)}
    {skipped > 0 && <li>The scan has already stopped, so the remaining {skipped} {skipped === 1 ? 'pair is' : 'pairs are'} never checked.</li>}
  </ul>
}

function EdgeView({ sceneId }) {
  const edge = EDGE_CASES[sceneId]
  const trace = edgeRun(sceneId)
  const { nums, k } = edge.input
  return <div style={COLUMN}>
    <CellRow cells={cellsFor(nums, { spans: gapSpans(nums, k) })} label={`Example with k = ${k}`} />
    <GapList nums={nums} k={k} />
    <p style={INK}>The solver returns <strong>{String(trace.result)}</strong> for this input.</p>
  </div>
}

function ImplementationView({ beat, run }) {
  const kinds = IMPLEMENTATION_KINDS[beat?.scene?.id ?? ''] ?? []
  const step = beat?.step ?? null
  if (!step) return <p style={DIM}>This operation is not needed for the current input.</p>
  const { nums, k } = run.input
  const { index, last, gap } = step.snapshot
  const spans = gap !== null && gap !== undefined && last !== null && index !== null
    ? [{ from: last + 1, to: index - 1, short: gap < k }]
    : []
  return <div style={COLUMN}>
    <CellRow cells={cellsFor(nums, { active: index ?? -1, last, spans })} label={`Positions (k = ${k})`} />
    <p style={INK}>
      {gap !== null && gap !== undefined ? `Zeros between the neighbours: ${gap}, compared with k = ${k}.` : (last !== null ? `Latest 1 so far: position ${last}.` : 'No 1 remembered yet.')}
    </p>
    {kinds.length > 0 && <small style={DIM}>Frame kind: {step.kind}</small>}
  </div>
}

// Text scenes: each draws the current input (or the authored fallback) to show the idea of its narration.
function ConceptView({ id, run }) {
  const input = run?.input ?? DEMO
  const { nums, k } = input
  const ones = onesAt(nums)
  const n = nums.length

  if (id === 'input-output') {
    const result = buildTrace(input).result
    return <div style={COLUMN}>
      <CellRow cells={cellsFor(nums)} label={`Current input (k = ${k})`} />
      <p style={INK}>Result for this input: <strong>{String(result)}</strong></p>
    </div>
  }

  if (id === 'goal') {
    return <div style={COLUMN}>
      <CellRow cells={cellsFor(nums, { spans: gapSpans(nums, k) })} label={`Seats needed (k = ${k})`} />
      <GapList nums={nums} k={k} />
    </div>
  }

  if (id === 'neighbours-suffice') {
    if (ones.length < 3) {
      return <div style={COLUMN}>
        <CellRow cells={cellsFor(nums)} label="Current input" />
        <p style={INK}>This input has fewer than three ones, so there is no wider span to check. Use an input with three or more ones to see the span.</p>
      </div>
    }
    const first = ones[0]
    const lastOne = ones[ones.length - 1]
    const spans = gapSpans(nums, k)
    const wide = lastOne - first - 1 - (ones.length - 2)
    const sum = spans.reduce((total, s) => total + (s.to - s.from + 1), 0)
    const smallest = Math.min(...spans.map(s => s.to - s.from + 1))
    return <div style={COLUMN}>
      <CellRow cells={cellsFor(nums, { spans })} label="Wide span between the first and last one" />
      <p style={INK}>The neighbouring gaps add up to <strong>{sum}</strong> zeros. The wide span from position {first} to {lastOne} holds the same <strong>{wide}</strong> zeros.</p>
      <p style={INK}>The smallest neighbouring gap is {smallest}, and k = {k}.</p>
    </div>
  }

  if (id === 'index-difference') {
    if (ones.length < 2) {
      return <div style={COLUMN}>
        <CellRow cells={cellsFor(nums)} label="Current input" />
        <p style={INK}>This input has fewer than two ones, so there is no difference to take.</p>
      </div>
    }
    const [a, b] = ones
    const diff = b - a
    return <div style={COLUMN}>
      <CellRow cells={cellsFor(nums, { active: b, last: a, spans: [{ from: a + 1, to: b - 1, short: false }] })} label="Index difference between two neighbouring ones" />
      <p style={INK}>The index difference is {b} minus {a} = {diff}. Subtracting one leaves {diff - 1} positions strictly between them, and all of them are zeros.</p>
    </div>
  }

  if (id === 'remember-latest') {
    return <div style={COLUMN}>
      <CellRow cells={cellsFor(nums, { active: ones[ones.length - 1] ?? -1, last: ones.length > 1 ? ones[ones.length - 2] : null })} label="Latest one and the one remembered before it" />
      {ones.length === 0
        ? <p style={INK}>There are no ones, so nothing is remembered.</p>
        : <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text)' }}>
          {ones.map((p, j) => <li key={p}>At the one at {p}, the remembered position is {j === 0 ? 'none yet' : ones[j - 1]}.</li>)}
        </ul>}
    </div>
  }

  if (id === 'brute-force-pairs') {
    const pairs = []
    for (let i = 0; i < ones.length; i++) for (let j = i + 1; j < ones.length; j++) pairs.push([ones[i], ones[j]])
    return <div style={COLUMN}>
      <CellRow cells={cellsFor(nums)} label="Ones in the input" />
      <p style={INK}>{ones.length} ones give {pairs.length} pairs to compare.</p>
      <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text)' }}>
        {pairs.map(([a, b]) => <li key={`${a}-${b}`}>Pair {a} and {b}: {b - a - 1} zeros between them.</li>)}
      </ul>
    </div>
  }

  if (id === 'window-check') {
    const p = ones[0]
    if (p === undefined) {
      return <div style={COLUMN}>
        <CellRow cells={cellsFor(nums)} label="Current input" />
        <p style={INK}>There are no ones, so no window is checked.</p>
      </div>
    }
    const end = Math.min(p + k, n - 1)
    const hit = nums.findIndex((x, i) => i > p && i <= end && x === 1)
    return <div style={COLUMN}>
      <CellRow cells={cellsFor(nums, { active: p, spans: [{ from: p + 1, to: end, short: false }] })} label={`Window of k = ${k} positions after the first one`} />
      <p style={INK}>{hit !== -1
        ? `Another one lies at position ${hit} inside the window, so this check returns false.`
        : `No other one lies inside the window, so this one passes. The same check repeats for each one.`}</p>
    </div>
  }

  if (id === 'collect-positions') {
    return <div style={COLUMN}>
      <div aria-label="Stored positions" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', color: 'var(--text)' }}>
        <span>List of positions:</span>
        {ones.length === 0 ? <small style={DIM}>empty</small> : ones.map(p => <span key={p} style={CHIP}>{p}</span>)}
      </div>
      <p style={INK}>The list holds {ones.length} entries, which grows with the number of ones. Only the latest one is needed for the next comparison.</p>
    </div>
  }

  if (id === 'choose-last') {
    return <div style={COLUMN}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div style={CARD}><strong>Positions list</strong><p style={INK}>{ones.length} stored entries</p></div>
        <div style={CARD}><strong>One variable</strong><p style={INK}>last = {ones.length ? ones[ones.length - 1] : 'none'}</p></div>
      </div>
      <p style={INK}>The single variable is the one kept by the chosen method. It holds the latest one, so the extra space stays constant.</p>
    </div>
  }
  return null
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (EDGE_CASES[id]) return <EdgeView sceneId={id} />
  if (IMPLEMENTATION_KINDS[id]) return <ImplementationView beat={{ ...beat, scene }} run={run} />
  if (CONCEPT_SCENES.includes(id)) return <ConceptView id={id} run={run} />
  return null
}
