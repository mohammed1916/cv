// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeRun, orderLimits, getLearningSteps } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Shows the header and rows of a result, so a scene can display the table it explains.
function ResultTable({ rows, label }) {
  return <table aria-label={label}>
    <thead><tr>{rows[0].map(cell => <th key={cell}>{cell}</th>)}</tr></thead>
    <tbody>{rows.slice(1).map(row => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th key={i}>{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody>
  </table>
}

// The input orders, one chip per order, so a scene can show exactly what it counted.
function OrderChips({ orders }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {orders.map(([customer, table, food], i) => <span key={i} style={chip}>{customer}: table {table}, {food}</span>)}
  </div>
}

function EdgeScene({ name, note }) {
  const run = edgeRun(name)
  return <>
    <p>{note}</p>
    <OrderChips orders={run.input} />
    <ResultTable rows={run.result} label="Edge case table" />
  </>
}

// Trace beat for the implementation and walkthrough scenes: the state after this operation.
function StepState({ step }) {
  const { rows = [] } = step.snapshot ?? {}
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {rows.length ? <ResultTable rows={rows} label="Table so far" /> : <em style={chip}>No rows printed yet</em>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a list of orders as [customer, table, food]. Output: a header row, then one row per table.</p>
    {run && <ResultTable rows={run.result} label="Output for this input" />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <ResultTable rows={run.result} label="Expected answer" />}
  </>
  if (id === 'order-rule') return <>
    <p>Each order adds one to a single cell. The table below is the same grid, filled from the orders:</p>
    {run && <ResultTable rows={run.result} label="Order counts" />}
  </>
  if (id === 'grid-rule') return <p>The header lists the foods alphabetically. Each table row follows the same column order.</p>
  if (id === 'edge-single-order') return <EdgeScene name="single" note="One order, for table 1 and Soup." />
  if (id === 'edge-one-food') return <EdgeScene name="oneFood" note="Every order is Tea, at tables 4 and 9." />
  if (id === 'edge-repeated-food') return <EdgeScene name="repeatedFood" note="Three customers order Soup at table 2." />
  if (id === 'edge-same-customer') return <EdgeScene name="sameCustomer" note="Ana places three orders at table 3, two of them Pie." />
  if (id === 'edge-numeric-table-order') return <EdgeScene name="numericOrder" note="Tables 10, 9 and 2 appear in the input." />
  if (id === 'edge-leading-zeros') return <EdgeScene name="leadingZeros" note="Table 007 and table 7 are the same table." />
  if (id === 'edge-missing-cell') return <EdgeScene name="missingCell" note="Table 1 orders Soup and table 2 orders Bread, so each has one zero." />
  if (id === 'edge-order-limits') return <>
    <p>The valid range is {orderLimits.min} to {orderLimits.max} orders. The smallest valid input looks like this:</p>
    <OrderChips orders={edgeExamples.single} />
    <p>Anything above {orderLimits.max} orders is refused before the trace starts.</p>
  </>
  if (id === 'intuition-count-first' || id === 'intuition-sorted-axes' || id === 'intuition-sparse-zeros') return <p>{getLearningSteps({ scene, run })[0].narration}</p>
  if (id === 'scan-per-cell' || id === 'sort-the-orders' || id === 'preallocated-grid' || id === 'chosen-strategy') return <p>{getLearningSteps({ scene, run })[0].narration}</p>
  if (beat?.step) return <StepState step={beat.step} />
  return null
}
