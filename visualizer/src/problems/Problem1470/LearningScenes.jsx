import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const tile = { minWidth: 40, padding: '5px 7px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: '#1c1917' }
const LIMIT = 12
const X_BG = '#bbf7d0'
const Y_BG = '#fde68a'
const REPEAT_BG = '#e9d5ff'

function More({ count, shown, label = 'more' }) {
  return count > shown ? <span style={{ color: 'var(--text-dim)' }}>… {count - shown} {label}</span> : null
}

// Plain value row, used for the output so far and the fixed answers.
function Row({ label, values, highlight = () => null }) {
  const shown = values.slice(0, LIMIT)
  return <div role="img" aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
    {shown.map((v, i) => <div key={i} style={{ ...tile, background: highlight(i) ?? 'transparent' }}>{v}</div>)}
    <More count={values.length} shown={shown.length} />
  </div>
}

// A row of cells, each with an optional small caption under it (a position or a slot number).
function Cells({ label, items }) {
  const shown = items.slice(0, LIMIT)
  return <div role="img" aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-start' }}>
    {shown.map((item, i) => <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <div style={{ ...tile, background: item.bg ?? 'transparent' }}>{item.value}</div>
      {item.caption !== undefined && <small style={{ color: 'var(--text-dim)', fontFamily: 'monospace' }}>{item.caption}</small>}
    </div>)}
    <More count={items.length} shown={shown.length} />
  </div>
}

function Legend() {
  return <p style={{ margin: '6px 0' }}>
    <span style={{ ...tile, background: X_BG, padding: '0 6px' }}>x</span> first half, <span style={{ ...tile, background: Y_BG, padding: '0 6px' }}>y</span> second half.
  </p>
}

// The input split at n. Colours default to the half each value belongs to.
function Halves({ nums, n, xBg = () => X_BG, yBg = () => Y_BG }) {
  const x = nums.slice(0, n).map((v, i) => ({ value: v, bg: xBg(i), caption: `pos ${i}` }))
  const y = nums.slice(n).map((v, i) => ({ value: v, bg: yBg(i), caption: `pos ${n + i}` }))
  return <>
    <p>First half (x)</p>
    <Cells label="First half" items={x} />
    <p>Second half (y)</p>
    <Cells label="Second half" items={y} />
  </>
}

// The output, each slot coloured by the half it comes from: even slots from x, odd slots from y.
function SourceOutput({ n, values, label, slotCaptions = false }) {
  return <Cells label={label} items={values.map((v, j) => {
    const fromX = j % 2 === 0
    const pos = fromX ? j / 2 : n + (j - 1) / 2
    return { value: v, bg: fromX ? X_BG : Y_BG, caption: slotCaptions ? `slot ${j}` : `from ${pos}` }
  })} />
}

function EdgeScene({ edge }) {
  const { nums, n } = edge.input
  return <>
    <p>Fixed example, n = {n}.</p>
    <Legend />
    <Halves nums={nums} n={n} />
    <p>Answer</p>
    <SourceOutput n={n} values={edge.answer} label="Fixed answer" />
  </>
}

function InputOutput({ run }) {
  const { nums, n } = run.input
  return <>
    <p>This input has {nums.length} values and n = {n}.</p>
    <Legend />
    <Halves nums={nums} n={n} />
    <p>Output, the same values interleaved:</p>
    <SourceOutput n={n} values={run.result} label="Output" />
  </>
}

function ExpectedOrder({ run }) {
  const { n } = run.input
  return <>
    <p>Each slot is labelled with its position in the output (slot) and the input position it copies (from).</p>
    <Legend />
    <SourceOutput n={n} values={run.result} label="Expected order" slotCaptions />
    <p>Slots 0, 2, 4 and so on take x, and slots 1, 3, 5 and so on take y.</p>
  </>
}

// Each offset i pairs the value at i with the value at n + i.
function PairsByOffset({ run }) {
  const { nums, n } = run.input
  const shown = Math.min(n, LIMIT)
  return <>
    <Legend />
    <div role="img" aria-label="Pairs by offset" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'stretch' }}>
      {Array.from({ length: shown }, (_, i) => <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, border: '1px dashed var(--border)', borderRadius: 8, padding: '4px 6px' }}>
        <div style={{ ...tile, background: X_BG }}>{nums[i]}</div>
        <small style={{ fontFamily: 'monospace' }}>offset {i}</small>
        <div style={{ ...tile, background: Y_BG }}>{nums[n + i]}</div>
      </div>)}
      <More count={n} shown={shown} label="pairs" />
    </div>
    <p>Each dashed box is one pair. The output places each pair side by side, in the order of its offset.</p>
  </>
}

// Each round reads one value from each half, in order, and writes two output slots.
function ForwardReads({ run }) {
  const { nums, n } = run.input
  const shown = Math.min(n, LIMIT)
  return <>
    {Array.from({ length: shown }, (_, i) => <div key={i} role="img" aria-label={`Round ${i + 1}`} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', margin: '4px 0' }}>
      <span style={{ fontFamily: 'monospace' }}>round {i + 1}</span>
      <span style={{ ...tile, background: X_BG }}>{nums[i]}</span>
      <small>pos {i}</small>
      <span style={{ ...tile, background: Y_BG }}>{nums[n + i]}</span>
      <small>pos {n + i}</small>
      <span>writes slots {2 * i} and {2 * i + 1}: {run.result[2 * i]}, {run.result[2 * i + 1]}</span>
    </div>)}
    <More count={n} shown={shown} label="rounds" />
  </>
}

// Values can repeat, so the scene points at where each repeated value sits in the input.
function RepeatedPositions({ run }) {
  const { nums } = run.input
  const groups = new Map()
  nums.forEach((v, p) => groups.set(v, [...(groups.get(v) ?? []), p]))
  const repeats = [...groups].filter(([, ps]) => ps.length > 1)
  const repeated = new Set(repeats.map(([v]) => v))
  return <>
    <Cells label="Input with repeated values" items={nums.map((v, p) => ({ value: v, bg: repeated.has(v) ? REPEAT_BG : 'transparent', caption: `pos ${p}` }))} />
    {repeats.length
      ? repeats.slice(0, 4).map(([v, ps]) => <p key={v}>The value {v} appears at positions {ps.join(', ')}, and each copy is placed by its position.</p>)
      : <p>No value repeats in this input, but the rule still works from positions alone.</p>}
  </>
}

// Shifting from the front: each half loses its first value, so the remaining queues shrink.
function ShiftRounds({ run }) {
  const { nums, n } = run.input
  const shown = Math.min(n, 4)
  const total = n * (n + 1)
  return <>
    {Array.from({ length: shown }, (_, k) => {
      const xLeft = nums.slice(k, n)
      const yLeft = nums.slice(n + k)
      return <div key={k} role="img" aria-label={`Round ${k + 1} queues`} style={{ margin: '6px 0' }}>
        <p>Round {k + 1}: the fronts are {nums[k]} and {nums[n + k]}. Values still left: {2 * (n - k)}.</p>
        <Cells label={`Round ${k + 1} first half`} items={xLeft.map((v, j) => ({ value: v, bg: j === 0 ? X_BG : 'transparent' }))} />
        <Cells label={`Round ${k + 1} second half`} items={yLeft.map((v, j) => ({ value: v, bg: j === 0 ? Y_BG : 'transparent' }))} />
      </div>
    })}
    <More count={n} shown={shown} label="more rounds, same pattern" />
    <p>Adding the values still left over all {n} rounds gives {total}, a rough count of the shifting work.</p>
  </>
}

// The index walk: every round reads two indices. The table lists them from the real trace.
function IndexWalk({ run }) {
  const reads = run.frames.filter(frame => frame.phase === 'take-y')
  const shown = reads.slice(0, LIMIT)
  const cell = { border: '1px solid var(--border)', padding: '3px 8px', textAlign: 'center' }
  return <>
    <table aria-label="Index walk reads" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead><tr>
        <th style={cell}>round</th><th style={cell}>x index i</th><th style={cell}>y index n + i</th><th style={cell}>output length</th>
      </tr></thead>
      <tbody>
        {shown.map((frame, index) => <tr key={index}>
          <td style={cell}>{frame.snapshot.i + 1}</td>
          <td style={cell}>{frame.snapshot.xIndex}</td>
          <td style={cell}>{frame.snapshot.yIndex}</td>
          <td style={cell}>{frame.snapshot.result.length}</td>
        </tr>)}
      </tbody>
    </table>
    <More count={reads.length} shown={shown.length} label="rounds" />
  </>
}

// Illustrates packing two values into one number. This is an illustration of the idea, not the solver's code.
function PackedPairs({ run }) {
  const { nums, n } = run.input
  const shown = Math.min(n, 3)
  return <>
    <p>Illustration of the idea only, not the solver's code: x + 1024 * y holds both values, because each value is at most 1000.</p>
    {Array.from({ length: shown }, (_, i) => {
      const x = nums[i]
      const y = nums[n + i]
      const packed = x + 1024 * y
      return <div key={i} role="img" aria-label={`Packed pair at offset ${i}`} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', margin: '4px 0' }}>
        <span style={{ ...tile, background: X_BG }}>x {x}</span>
        <span style={{ ...tile, background: Y_BG }}>y {y}</span>
        <span>packed</span>
        <span style={tile}>{packed}</span>
        <span>unpacked</span>
        <span style={tile}>{packed % 1024}, {Math.floor(packed / 1024)}</span>
      </div>
    })}
    <More count={n} shown={shown} label="more pairs" />
  </>
}

// Rough operation counts for this input. Bars are not timings.
function ApproachBars({ run }) {
  const n = run.input.n
  const rows = [
    { name: 'Shift from the front', work: n * (n + 1), note: 'O(n^2) time' },
    { name: 'Index walk (chosen)', work: 2 * n, note: 'O(n) time, O(n) output' },
    { name: 'Packed in place', work: 4 * n, note: 'O(n) time, O(1) extra' },
  ]
  const max = Math.max(...rows.map(row => row.work))
  return <div role="img" aria-label="Approach comparison" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    {rows.map((row, index) => <div key={row.name} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <span style={{ minWidth: 170, fontWeight: index === 1 ? 700 : 400 }}>{row.name}</span>
      <span style={{ display: 'inline-block', height: 14, width: Math.round((row.work / max) * 220), borderRadius: 4, background: index === 1 ? 'var(--primary)' : 'var(--border)' }} />
      <small style={{ fontFamily: 'monospace' }}>{row.work} steps, {row.note}</small>
    </div>)}
    <small>Bar lengths are rough step counts for n = {n}, not timings.</small>
  </div>
}

// The trace step scenes: each shows the current reads and the output so far.
function TraceStep({ step, run }) {
  const { nums, n } = run.input
  const s = step.snapshot
  return <>
    <Legend />
    <Halves nums={nums} n={n}
      xBg={i => (i === s.xIndex ? X_BG : 'transparent')}
      yBg={i => (n + i === s.yIndex ? Y_BG : 'transparent')} />
    <p>Output so far</p>
    <Row label="Output so far" values={s.result} highlight={i => (i === s.result.length - 1 ? Y_BG : null)} />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES[id]
  if (edge) return <EdgeScene edge={edge} />

  if (run) {
    if (id === 'input-output') return <InputOutput run={run} />
    if (id === 'expected-order') return <ExpectedOrder run={run} />
    if (id === 'intuition-pairing') return <PairsByOffset run={run} />
    if (id === 'intuition-ordered-reads') return <ForwardReads run={run} />
    if (id === 'intuition-positions') return <RepeatedPositions run={run} />
    if (id === 'alt-brute-force') return <ShiftRounds run={run} />
    if (id === 'alt-index-walk') return <IndexWalk run={run} />
    if (id === 'alt-packing') return <PackedPairs run={run} />
    if (id === 'chosen-approach') return <ApproachBars run={run} />
  }

  const step = beat?.step
  if (step && run) return <TraceStep step={step} run={run} />
  return null
}
