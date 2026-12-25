import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'
import NovemberCalendar from './NovemberCalendar'
import edgeCaseData from './edgeCaseData.json'

const inputLabel = 'Object with a Purchases table (user_id, purchase_date as YYYY-MM-DD, amount_spend)'
const complexity = 'One filter pass plus one grouping pass: O(n) time with one entry per Friday. The visualizer caps the table at 20 rows.'
const examples = [{
  label: 'Sample',
  input: '{"Purchases":[{"user_id":1,"purchase_date":"2023-11-03","amount_spend":40},{"user_id":2,"purchase_date":"2023-11-03","amount_spend":25},{"user_id":1,"purchase_date":"2023-11-10","amount_spend":15},{"user_id":3,"purchase_date":"2023-11-08","amount_spend":99},{"user_id":4,"purchase_date":"2023-11-17","amount_spend":60},{"user_id":2,"purchase_date":"2023-11-17","amount_spend":5},{"user_id":5,"purchase_date":"2023-12-01","amount_spend":70},{"user_id":3,"purchase_date":"2023-11-24","amount_spend":30}]}',
},
  { label: "Single Friday purchase", input: '{"Purchases":[{"user_id":1,"purchase_date":"2023-11-03","amount_spend":40}]}' },
  { label: "No Friday purchases", input: '{"Purchases":[{"user_id":1,"purchase_date":"2023-11-06","amount_spend":12}]}' },
  { label: "Equal Friday totals", input: '{"Purchases":[{"user_id":1,"purchase_date":"2023-11-10","amount_spend":25},{"user_id":2,"purchase_date":"2023-11-24","amount_spend":25}]}' },
  { label: "Long run: 20 purchases", input: '{"Purchases":[{"user_id":5,"purchase_date":"2023-11-23","amount_spend":96},{"user_id":5,"purchase_date":"2023-11-12","amount_spend":5},{"user_id":6,"purchase_date":"2023-11-26","amount_spend":58},{"user_id":7,"purchase_date":"2023-11-08","amount_spend":18},{"user_id":5,"purchase_date":"2023-11-03","amount_spend":46},{"user_id":3,"purchase_date":"2023-11-24","amount_spend":28},{"user_id":2,"purchase_date":"2023-11-27","amount_spend":75},{"user_id":5,"purchase_date":"2023-11-23","amount_spend":83},{"user_id":2,"purchase_date":"2023-11-15","amount_spend":28},{"user_id":1,"purchase_date":"2023-11-01","amount_spend":10},{"user_id":4,"purchase_date":"2023-11-10","amount_spend":16},{"user_id":6,"purchase_date":"2023-11-22","amount_spend":6},{"user_id":7,"purchase_date":"2023-11-22","amount_spend":56},{"user_id":3,"purchase_date":"2023-11-01","amount_spend":88},{"user_id":7,"purchase_date":"2023-11-19","amount_spend":30},{"user_id":2,"purchase_date":"2023-11-06","amount_spend":52},{"user_id":2,"purchase_date":"2023-11-26","amount_spend":92},{"user_id":5,"purchase_date":"2023-11-07","amount_spend":63},{"user_id":5,"purchase_date":"2023-11-28","amount_spend":74},{"user_id":7,"purchase_date":"2023-11-18","amount_spend":82}]}' },
]

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
  question: "For November 2023, total each Friday's purchases grouped by week of the month.",
  approaches: [
    { name: "Filter then group", intuition: "Select November Fridays, sum purchases by date, and label each date with its week of the month.", time: "O(n)", space: "O(n)" },
  ],
}

function Rows({ columns = [], rows = [] }) {
  return <div style={{ overflowX: 'auto' }}>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column}>{String(row[column] ?? '')}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <NovemberCalendar rows={step.rows} stage={step.phase} />
    <Rows columns={step.columns} rows={step.rows} />
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function FridayPurchasesVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Filter to November 2023 first, then keep only Fridays. A December 1 purchase is a Friday but falls outside the month, so it is skipped.</p>
    <p>Week of month is the day number divided by seven, rounded up: days 1 to 7 are week 1, days 8 to 14 are week 2, and so on.</p>
  </>} />
}
