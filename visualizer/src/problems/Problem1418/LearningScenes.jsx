// Scenes for the guided story. Each picture is drawn from the run's input, result and frames, so it matches the walkthrough.
import { edgeExamples, edgeRun, orderLimits, getLearningSteps } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const hotChip = { ...chip, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// One cell of a count grid. Highlighted cells are the ones a scene points at; zero cells are dimmed.
const cellBox = (hot, zero) => ({
  fontFamily: 'monospace', minWidth: 34, textAlign: 'center', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  opacity: zero && !hot ? 0.45 : 1,
})

const unique = list => [...new Set(list)]
const pairKey = (table, food) => `${table}|${food}`

// The count stored in a result table for one table row and one food column; zero when there is no such cell.
function valueAt(rows, table, food) {
  const col = rows[0].indexOf(food)
  const row = rows.find((r, i) => i > 0 && r[0] === table)
  return row && col > 0 ? Number(row[col]) : 0
}

// Number of cells in a candidate grid that differ from the final result.
function countMismatches(rows, final) {
  let wrong = 0
  const header = rows[0]
  rows.slice(1).forEach(([table, ...cells]) => cells.forEach((value, i) => {
    if (Number(value) !== valueAt(final, table, header[i + 1])) wrong += 1
  }))
  return wrong
}

// A table of counts: header row of foods, then one row per table. Cells that isMarked picks are highlighted.
function CountGrid({ rows, label, isMarked = (t, f, v) => v > 0 }) {
  const [header, ...body] = rows
  return <table aria-label={label} style={{ borderSpacing: 3 }}>
    <thead><tr><th>Table</th>{header.slice(1).map(food => <th key={food} style={{ fontFamily: 'monospace' }}>{food}</th>)}</tr></thead>
    <tbody>{body.map(([table, ...cells]) => <tr key={table}>
      <th>{table}</th>
      {cells.map((value, i) => {
        const n = Number(value)
        const hot = isMarked(table, header[i + 1], n)
        return <td key={i} style={{ padding: 0 }}><span style={cellBox(hot, n === 0)}>{value}</span></td>
      })}
    </tr>)}</tbody>
  </table>
}

// The orders as chips. isHot picks the orders a scene is talking about.
function OrderChips({ orders, isHot = () => false }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {orders.map(([customer, table, food], i) => <span key={i} style={isHot(i) ? hotChip : chip}>{customer}: table {table}, {food}</span>)}
  </div>
}

// A labelled row of chips, used to compare two orders of the same values (first seen, sorted, text, numeric).
function ChipRow({ label, items }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
    <span>{label}:</span>
    {items.map((item, i) => <span key={i} style={chip}>{item}</span>)}
  </div>
}

// Foods and tables as they first appear in the input, beside their sorted order in the result.
function AxesCompare({ run, withTables = false }) {
  const header = run.result[0]
  return <>
    <ChipRow label="Foods as first seen" items={unique(run.input.map(o => o[2]))} />
    <ChipRow label="Foods sorted" items={header.slice(1)} />
    {withTables && <>
      <ChipRow label="Tables as first seen" items={unique(run.input.map(o => o[1]))} />
      <ChipRow label="Tables sorted as numbers" items={run.result.slice(1).map(row => row[0])} />
    </>}
  </>
}

function EdgeScene({ name, note, isMarked, textSort = false }) {
  const run = edgeRun(name)
  const labels = run.result.slice(1).map(row => row[0])
  return <>
    <p>{note}</p>
    <OrderChips orders={edgeExamples[name]} />
    {textSort && <ChipRow label="Rows sorted as text" items={labels.slice().sort()} />}
    {textSort && <ChipRow label="Rows sorted as numbers" items={labels} />}
    <CountGrid rows={run.result} label="Edge case table" isMarked={isMarked} />
  </>
}

// Counting before printing: a row printed after half the orders disagrees with the final answer.
function EarlyPrint({ run }) {
  const { input, result } = run
  const half = Math.max(1, Math.ceil(input.length / 2))
  const early = input.slice(0, half)
  const header = result[0]
  const earlyRows = [header, ...result.slice(1).map(([table]) => [
    table, ...header.slice(1).map(food => String(early.filter(o => o[1] === table && o[2] === food).length)),
  ])]
  return <>
    <p>Printed after only the first {half} of {input.length} orders:</p>
    <CountGrid rows={earlyRows} label="Early print" isMarked={(t, f, v) => v !== valueAt(result, t, f)} />
    <p>{countMismatches(earlyRows, result)} highlighted cells would print the wrong number. Printed after every order:</p>
    <CountGrid rows={result} label="Final print" />
  </>
}

// The first order and the one cell it touches, before and after it is counted.
function OrderRule({ run }) {
  const [, table, food] = run.input[0]
  const before = run.frames[0].snapshot.counts[table]?.[food] ?? 0
  const after = run.frames.find(frame => frame.snapshot.current === 0).snapshot.counts[table]?.[food] ?? 0
  return <>
    <OrderChips orders={run.input} isHot={i => i === 0} />
    <p>Table {table}, {food}: {before} before this order, {after} after it.</p>
    <CountGrid rows={run.result} label="Order counts" isMarked={(t, f) => t === table && f === food} />
  </>
}

// Scan-per-cell: one cell is counted by reading every order, and the matches are the ones highlighted.
function ScanCell({ run }) {
  const [tableTarget, foodTarget] = [run.result[1][0], run.result[0][1]]
  const matches = o => o[1] === tableTarget && o[2] === foodTarget
  const cells = (run.result.length - 1) * (run.result[0].length - 1)
  const matched = run.input.filter(matches).length
  return <>
    <CountGrid rows={run.result} label="Cell being counted" isMarked={(t, f) => t === tableTarget && f === foodTarget} />
    <p>Counting table {tableTarget}, {foodTarget}: the loop reads all {run.input.length} orders and keeps the {matched} matches.</p>
    <OrderChips orders={run.input} isHot={i => matches(run.input[i])} />
    <p>{`Repeat for all ${cells} cells, which is ${cells * run.input.length} order reads in total.`}</p>
  </>
}

// Sort-then-count: the orders grouped by equal table and food, so each run is counted in one pass.
function SortedRuns({ run }) {
  const sorted = [...run.input].sort((a, b) => Number(a[1]) - Number(b[1]) || (a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : 0))
  const groups = []
  sorted.forEach(order => {
    const last = groups[groups.length - 1]
    if (last && last[0][1] === order[1] && last[0][2] === order[2]) last.push(order)
    else groups.push([order])
  })
  return <>
    <p>Sorted by table, then food:</p>
    <div aria-label="Sorted orders" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {groups.map((group, g) => <span key={g} style={{ display: 'inline-flex', gap: 4, border: '1px dashed var(--primary)', borderRadius: 8, padding: 4 }}>
        <OrderChips orders={group} />
      </span>)}
    </div>
    <p>{`${groups.length} runs of equal pairs, each counted in one pass.`}</p>
  </>
}

// Preallocated grid: every table number up to the largest one gets a row, so most rows stay empty.
function PreallocatedGrid({ run }) {
  const header = run.result[0]
  const foods = header.slice(1)
  const maxTable = Math.max(...run.input.map(o => Number(o[1])))
  const shownRows = Math.min(maxTable, 24)
  const labels = Array.from({ length: shownRows }, (_, i) => String(i + 1))
  const grid = [header, ...labels.map(table => [table, ...foods.map(food => String(valueAt(run.result, table, food)))])]
  const stored = unique(run.input.map(o => pairKey(o[1], o[2]))).length
  return <>
    <CountGrid rows={grid} label="Preallocated grid" />
    {maxTable > shownRows && <p>{`Rows ${shownRows + 1} to ${maxTable} are not drawn.`}</p>}
    <p>{`The grid has ${maxTable * foods.length} cells for ${stored} stored counts.`}</p>
  </>
}

// The chosen map of maps: each table holds only the foods it ordered, taken from the final frame.
function MapOfMaps({ run }) {
  const counts = run.frames[run.frames.length - 1].snapshot.counts
  return <>
    <ul aria-label="Map of maps" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6 }}>
      {run.result.slice(1).map(([table]) => <li key={table} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
        <span style={hotChip}>Table {table}</span>
        {Object.entries(counts[table] ?? {}).map(([food, n]) => <span key={food} style={chip}>{food}: {n}</span>)}
      </li>)}
    </ul>
    <AxesCompare run={run} />
  </>
}

// Trace beat for the implementation and walkthrough scenes: the grid so far, with the current order's cell highlighted.
function StepState({ step, order }) {
  const snap = step.snapshot ?? {}
  const { rows = [], foods = [], tables = [], counts = {} } = snap
  let view = null
  if (rows.length) view = <CountGrid rows={rows} label="Table so far" />
  else if (tables.length) {
    const grid = [['Table', ...foods], ...tables.map(table => [table, ...foods.map(food => String(counts[table]?.[food] ?? 0))])]
    view = <CountGrid rows={grid} label="Counts so far" isMarked={(t, f) => order?.[1] === t && order?.[2] === f} />
  }
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {view ?? <em style={chip}>No orders counted yet</em>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const text = getLearningSteps({ scene })[0]?.narration

  if (id === 'input-output') return <>
    <p>Input: a list of orders as [customer, table, food]. Output: a header row, then one row per table.</p>
    {run && <>
      <OrderChips orders={run.input} />
      <CountGrid rows={run.result} label="Output for this input" />
    </>}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is shown below. Lit cells hold a count, and dimmed cells are zero.</p>
    {run && <CountGrid rows={run.result} label="Expected answer" />}
  </>
  if (id === 'order-rule') return <>
    <p>Each order adds one to a single cell. The first order is highlighted below, with its cell before and after the count:</p>
    {run && <OrderRule run={run} />}
  </>
  if (id === 'grid-rule') return <>
    <p>Foods become columns and tables become rows. The header lists the food names in sorted order, and every table row uses the same column order.</p>
    {run && <>
      <AxesCompare run={run} />
      <CountGrid rows={run.result} label="Grid with sorted columns" />
    </>}
  </>
  if (id === 'edge-single-order') return <EdgeScene name="single" note="One order, for table 1 and Soup." />
  if (id === 'edge-one-food') return <EdgeScene name="oneFood" note="Every order is Tea, at tables 4 and 9." />
  if (id === 'edge-repeated-food') return <EdgeScene name="repeatedFood" note="Three customers order Soup at table 2. Cells above 1 are highlighted." isMarked={(t, f, v) => v > 1} />
  if (id === 'edge-same-customer') return <EdgeScene name="sameCustomer" note="Ana places three orders at table 3, two of them Pie. The count of 2 is highlighted." isMarked={(t, f, v) => v > 1} />
  if (id === 'edge-numeric-table-order') return <EdgeScene name="numericOrder" note="Tables 10, 9 and 2 appear in the input." textSort />
  if (id === 'edge-leading-zeros') return <EdgeScene name="leadingZeros" note="Table 007 and table 7 are the same table." />
  if (id === 'edge-missing-cell') return <EdgeScene name="missingCell" note="Table 1 orders Soup and table 2 orders Bread, so each has one zero." isMarked={(t, f, v) => v === 0} />
  if (id === 'edge-order-limits') return <>
    <p>The valid range is {orderLimits.min} to {orderLimits.max} orders. The smallest valid input looks like this:</p>
    <OrderChips orders={edgeExamples.single} />
    <div aria-label="Order count range" style={{ display: 'flex', alignItems: 'stretch', gap: 6, margin: '8px 0' }}>
      <span style={chip}>0 refused</span>
      <span style={{ ...hotChip, flex: 1, textAlign: 'center' }}>{orderLimits.min} to {orderLimits.max} accepted</span>
      <span style={chip}>{orderLimits.max + 1} or more refused</span>
    </div>
    <p>Anything above {orderLimits.max} orders is refused before the trace starts.</p>
  </>
  if (id === 'intuition-count-first') return <>
    <p>{text}</p>
    {run && <EarlyPrint run={run} />}
  </>
  if (id === 'intuition-sorted-axes') return <>
    <p>{text}</p>
    {run && <>
      <AxesCompare run={run} withTables />
      <CountGrid rows={run.result} label="Sorted layout" />
    </>}
  </>
  if (id === 'intuition-sparse-zeros') return <>
    <p>{text}</p>
    {run && <>
      <CountGrid rows={run.result} label="Stored and empty cells" />
      <p>{`${unique(run.input.map(o => pairKey(o[1], o[2]))).length} of ${(run.result.length - 1) * (run.result[0].length - 1)} cells hold a stored count. The rest are read as zero.`}</p>
    </>}
  </>
  if (id === 'scan-per-cell') return <>
    <p>{text}</p>
    {run && <ScanCell run={run} />}
  </>
  if (id === 'sort-the-orders') return <>
    <p>{text}</p>
    {run && <SortedRuns run={run} />}
  </>
  if (id === 'preallocated-grid') return <>
    <p>{text}</p>
    {run && <PreallocatedGrid run={run} />}
  </>
  if (id === 'chosen-strategy') return <>
    <p>{text}</p>
    {run && <MapOfMaps run={run} />}
  </>
  if (beat?.step) return <StepState step={beat.step} order={run?.input?.[beat.step.snapshot?.current]} />
  return null
}
