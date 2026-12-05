// Scenes for the guided story. Every picture is drawn from authored inputs or from the trace frames of the loaded run.
import { getLearningSteps } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps }

// Authored grid for the intuition and alternative scenes. It is not a statement example.
const TOUR = { pizza: ['A.A.', '....', '..A.'], k: 2 }
const TOUR_RUN = buildTrace(parseInput(JSON.stringify(TOUR)))
const TOUR_THREE = buildTrace(parseInput(JSON.stringify({ pizza: TOUR.pizza, k: 3 })))
const TOUR_TABLE_UPDATES = TOUR_THREE.frames.filter(frame => frame.phase === 'cell').length
const TOUR_VISITS = visitCounts(TOUR.pizza, 3)

const chip = { padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', fontFamily: 'monospace', fontSize: '.85rem' }

// Apples in the rectangle of rows r1..r2-1 and columns c1..c2-1.
function applesIn(pizza, r1, c1, r2, c2) {
  let n = 0
  for (let r = r1; r < r2; r++) for (let c = c1; c < c2; c++) if (pizza[r][c] === 'A') n++
  return n
}

// Gap lines: a horizontal gap after row r or a vertical gap after column c where both sides keep an apple.
function cutGaps(pizza) {
  const R = pizza.length
  const C = pizza[0].length
  const rows = []
  const cols = []
  for (let r = 0; r < R - 1; r++) if (applesIn(pizza, 0, 0, r + 1, C) > 0 && applesIn(pizza, r + 1, 0, R, C) > 0) rows.push(r)
  for (let c = 0; c < C - 1; c++) if (applesIn(pizza, 0, 0, R, c + 1) > 0 && applesIn(pizza, 0, c + 1, R, C) > 0) cols.push(c)
  return { rows, cols }
}

// The cells the table lookup for corner (r, c) reads, mirroring the solver's two loops.
function readCells(pizza, r, c) {
  const R = pizza.length
  const C = pizza[0].length
  const cells = []
  for (let r2 = r + 1; r2 < R; r2++) if (applesIn(pizza, r, c, r2, C) > 0) cells.push([r2, c])
  for (let c2 = c + 1; c2 < C; c2++) if (applesIn(pizza, r, c, R, c2) > 0) cells.push([r, c2])
  return cells
}

// Plain recursion without a table, counting every call and every rectangle it reaches.
function visitCounts(pizza, k) {
  const R = pizza.length
  const C = pizza[0].length
  const counts = new Map()
  const f = (r, c, p) => {
    const key = `${r},${c},${p}`
    counts.set(key, (counts.get(key) || 0) + 1)
    if (p === 1) return applesIn(pizza, r, c, R, C) > 0 ? 1 : 0
    let total = 0
    for (let r2 = r + 1; r2 < R; r2++) if (applesIn(pizza, r, c, r2, C) > 0) total += f(r2, c, p - 1)
    for (let c2 = c + 1; c2 < C; c2++) if (applesIn(pizza, r, c, R, c2) > 0) total += f(r, c2, p - 1)
    return total
  }
  f(0, 0, k)
  const calls = [...counts.values()].reduce((sum, n) => sum + n, 0)
  return { counts, calls, distinct: counts.size }
}

function PizzaGrid({ pizza, r = null, c = null, gaps = null, region = null, reads = null, label = 'Pizza grid' }) {
  const R = pizza.length
  const C = pizza[0].length
  return <div role="table" aria-label={label} style={{ display: 'grid', gridTemplateColumns: `repeat(${C}, 34px)`, gap: 3, width: 'max-content' }}>
    {pizza.flatMap((row, i) => row.split('').map((ch, j) => {
      const shadows = [
        gaps?.cols.includes(j) && 'inset -3px 0 0 var(--primary)',
        gaps?.rows.includes(i) && 'inset 0 -3px 0 var(--primary)',
      ].filter(Boolean).join(', ')
      const inRegion = region && i >= region.r1 && i < region.r2 && j >= region.c1 && j < region.c2
      const read = reads?.some(([a, b]) => a === i && b === j)
      const hot = i === r && j === c
      return <div key={`${i}-${j}`} style={{
        width: 34, height: 30, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: 'monospace',
        border: `${hot ? 2 : 1}px solid ${hot ? 'var(--text)' : 'var(--border)'}`,
        background: ch === 'A' ? 'var(--surface2)' : 'transparent',
        outline: inRegion ? '2px solid var(--primary)' : read ? '2px dashed var(--primary)' : 'none',
        outlineOffset: -4,
        boxShadow: shadows || undefined,
      }}>{ch}</div>
    }))}
  </div>
}

// Numbers table: the ways table of one layer, or the prefix apple counts.
function NumberGrid({ table, r = null, c = null, reads = null, label, cellWidth = 44 }) {
  return <div role="table" aria-label={label} style={{ display: 'grid', gridTemplateColumns: `repeat(${table[0].length}, ${cellWidth}px)`, gap: 3, width: 'max-content' }}>
    {table.flatMap((row, i) => row.map((v, j) => {
      const hot = i === r && j === c
      const read = reads?.some(([a, b]) => a === i && b === j)
      return <div key={`${i}-${j}`} style={{
        width: cellWidth, height: 30, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: 'monospace', fontSize: '.8rem',
        border: `${hot ? 2 : 1}px solid ${hot ? 'var(--text)' : 'var(--border)'}`,
        outline: read ? '2px dashed var(--primary)' : 'none', outlineOffset: -4,
      }}>{v}</div>
    }))}
  </div>
}

function WaysTable({ table, r, c, reads }) {
  return <NumberGrid table={table} r={r} c={c} reads={reads} label="Ways table" />
}

function PrefixTable({ prefix }) {
  return <figure style={{ margin: '8px 0' }}>
    <NumberGrid table={prefix} label="Prefix apple counts" cellWidth={34} />
    <figcaption>Each entry counts apples above and to the left of that corner line.</figcaption>
  </figure>
}

function OutputRule() {
  return <figure aria-label="Output rule" style={{ margin: '8px 0' }}>
    <PizzaGrid pizza={TOUR.pizza} label="Authored grid" />
    <p>For this grid and k = {TOUR.k}, the answer is <output>{TOUR_RUN.result}</output>.</p>
    <small>Printed modulo 1000000007, so a large count wraps around.</small>
  </figure>
}

function ApplesDecide() {
  const C = TOUR.pizza[0].length
  const removed = applesIn(TOUR.pizza, 0, 0, 1, C)
  return <figure aria-label="Apples in a candidate piece" style={{ margin: '8px 0' }}>
    <PizzaGrid pizza={TOUR.pizza} region={{ r1: 0, c1: 0, r2: 1, c2: C }} label="Candidate piece" />
    <figcaption>The outlined top strip would be handed away. It holds {removed} apples, so this cut is allowed.</figcaption>
  </figure>
}

function CornerRectangles() {
  const R = TOUR.pizza.length
  const C = TOUR.pizza[0].length
  const left = applesIn(TOUR.pizza, 1, 0, R, C)
  return <figure aria-label="Remaining corner" style={{ margin: '8px 0' }}>
    <PizzaGrid pizza={TOUR.pizza} region={{ r1: 1, c1: 0, r2: R, c2: C }} gaps={{ rows: [0], cols: [] }} label="Remaining corner" />
    <figcaption>After the cut below row 0, the outlined lower-right region remains with {left} apples.</figcaption>
  </figure>
}

function LayerTable() {
  const first = TOUR_RUN.frames.find(frame => frame.phase === 'base').snapshot.table
  const last = TOUR_RUN.frames.at(-1).snapshot.table
  return <figure aria-label="Layer tables" style={{ margin: '8px 0' }}>
    <p>Layer for one piece:</p>
    <WaysTable table={first} />
    <p>Layer for {TOUR.k} pieces, which reads the layer above it:</p>
    <WaysTable table={last} r={0} c={0} />
  </figure>
}

function BruteForce() {
  const gaps = cutGaps(TOUR.pizza)
  const plans = [...gaps.rows.map(r => `cut below row ${r}`), ...gaps.cols.map(c => `cut right of column ${c}`)]
  return <figure aria-label="Listed plans" style={{ margin: '8px 0' }}>
    <p>Complete plans for {TOUR.k} pieces, each written out one by one:</p>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{plans.map(plan => <span key={plan} style={chip}>{plan}</span>)}</div>
    <figcaption>The list has {plans.length} entries. Brute force keeps every plan in view, so the list grows with each extra piece.</figcaption>
  </figure>
}

function MemoVisits() {
  const repeated = [...TOUR_VISITS.counts.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 4)
  return <figure aria-label="Repeated rectangles" style={{ margin: '8px 0' }}>
    <p>{TOUR_VISITS.calls} calls reach only {TOUR_VISITS.distinct} different rectangles for {3} pieces.</p>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {repeated.map(([key, n]) => {
        const [r, c, p] = key.split(',')
        return <span key={key} style={chip}>row {r}, column {c}, {p} pieces: {n} times</span>
      })}
    </div>
    <figcaption>These are the rectangles solved again and again without a stored answer.</figcaption>
  </figure>
}

function PrefixScene() {
  const prefix = TOUR_RUN.frames.find(frame => frame.phase === 'setup').snapshot.prefix
  return <PrefixTable prefix={prefix} />
}

function Comparison() {
  const bars = [
    { label: 'Plain recursion calls', value: TOUR_VISITS.calls },
    { label: 'Distinct rectangles', value: TOUR_VISITS.distinct },
    { label: 'Table updates', value: TOUR_TABLE_UPDATES },
  ]
  const max = Math.max(...bars.map(bar => bar.value))
  return <figure aria-label="Work comparison" style={{ margin: '8px 0' }}>
    {bars.map(bar => <div key={bar.label} style={{ display: 'grid', gridTemplateColumns: '180px 1fr 48px', gap: 6, alignItems: 'center', margin: '4px 0' }}>
      <span>{bar.label}</span>
      <span style={{ display: 'block', height: 12, width: `${Math.max(4, (bar.value / max) * 100)}%`, background: 'var(--primary)', borderRadius: 4 }} />
      <span style={{ fontFamily: 'monospace' }}>{bar.value}</span>
    </div>)}
    <figcaption>Counts from running each method on the same authored grid with {3} pieces.</figcaption>
  </figure>
}

const TEXT_VISUALS = {
  'output-rule': OutputRule,
  'apples-decide': ApplesDecide,
  'corner-rectangles': CornerRectangles,
  'layer-table': LayerTable,
  'brute-force': BruteForce,
  'memo-free-recursion': MemoVisits,
  'prefix-table-dp': PrefixScene,
  'chosen-approach': Comparison,
}

// Text scenes show the narration plus the picture they describe. Implementation beats show the trace frame.
export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.step) {
    const { snapshot, phase } = beat.step
    const updating = phase === 'cell' || phase === 'cut'
    const reads = updating && snapshot.r !== null ? readCells(snapshot.pizza, snapshot.r, snapshot.c) : null
    const region = updating && snapshot.r !== null
      ? { r1: snapshot.r, c1: snapshot.c, r2: snapshot.pizza.length, c2: snapshot.pizza[0].length }
      : null
    return <>
      <p>{beat.narration}</p>
      {snapshot.prefix && <PrefixTable prefix={snapshot.prefix} />}
      <PizzaGrid pizza={snapshot.pizza} r={snapshot.r} c={snapshot.c} region={region} />
      {snapshot.table && <WaysTable table={snapshot.table} r={snapshot.r} c={snapshot.c} reads={reads} />}
      {updating && snapshot.value !== null && <p>Value written: <output>{snapshot.value}</output></p>}
    </>
  }
  if (beat && 'edgeInput' in beat) {
    const { edgeInput, rejected, run: edgeRun } = beat
    const gaps = !rejected && edgeInput.k > 1 ? cutGaps(edgeInput.pizza) : null
    const total = gaps ? gaps.rows.length + gaps.cols.length : 0
    return <>
      <p>{beat.narration}</p>
      <PizzaGrid pizza={edgeInput.pizza} gaps={gaps} label="Edge pizza grid" />
      {gaps && <p>Gap lines: {total}. Each marks a place where one cut keeps an apple on both sides.</p>}
      <p>k = {edgeInput.k}</p>
      {rejected
        ? <p role="status">Rejected: the pizza needs at least one apple.</p>
        : <p role="status">Answer: {edgeRun.result}</p>}
    </>
  }
  if (id === 'pizza-input' && run) return <>
    <p>{beat?.narration}</p>
    <PizzaGrid pizza={run.input.pizza} />
    <p>k = {run.input.k}</p>
  </>
  const Visual = TEXT_VISUALS[id]
  if (Visual) return <>
    <p>{beat?.narration ?? scene.title}</p>
    <Visual />
  </>
  return <p>{beat?.narration ?? scene.title}</p>
}
