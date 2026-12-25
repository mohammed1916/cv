import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'
import NovemberCalendar from './NovemberCalendar'
import edgeCaseData from './edgeCaseData.json'

const inputLabel = 'Object with a Purchases table'
const complexity = 'O(p + f) for p purchase rows and f Fridays. The visualizer caps Purchases at 12 rows.'
const examples = [{
  label: 'Sample',
  input: '{"Purchases":[{"user_id":1,"purchase_date":"2023-11-03","amount_spend":50},{"user_id":2,"purchase_date":"2023-11-03","amount_spend":30},{"user_id":3,"purchase_date":"2023-11-10","amount_spend":20},{"user_id":4,"purchase_date":"2023-11-04","amount_spend":99},{"user_id":5,"purchase_date":"2023-10-27","amount_spend":70},{"user_id":6,"purchase_date":"2023-11-24","amount_spend":15},{"user_id":7,"purchase_date":"2023-11-24","amount_spend":5}]}',
},
  { label: "Single purchase", input: '{"Purchases":[{"user_id":3,"purchase_date":"2023-11-17","amount_spend":44}]}' },
  { label: "Same Friday tie", input: '{"Purchases":[{"user_id":1,"purchase_date":"2023-11-03","amount_spend":30},{"user_id":2,"purchase_date":"2023-11-03","amount_spend":30}]}' },
  { label: "Friday in the last week", input: '{"Purchases":[{"user_id":4,"purchase_date":"2023-11-24","amount_spend":8},{"user_id":5,"purchase_date":"2023-11-30","amount_spend":60}]}' },
  { label: "Long run: 12 purchases", input: '{"Purchases":[{"user_id":4,"purchase_date":"2023-11-13","amount_spend":40},{"user_id":4,"purchase_date":"2023-11-12","amount_spend":34},{"user_id":2,"purchase_date":"2023-11-20","amount_spend":56},{"user_id":6,"purchase_date":"2023-11-18","amount_spend":75},{"user_id":5,"purchase_date":"2023-11-26","amount_spend":93},{"user_id":5,"purchase_date":"2023-11-12","amount_spend":76},{"user_id":5,"purchase_date":"2023-11-21","amount_spend":49},{"user_id":5,"purchase_date":"2023-11-12","amount_spend":86},{"user_id":4,"purchase_date":"2023-11-18","amount_spend":95},{"user_id":4,"purchase_date":"2023-11-04","amount_spend":87},{"user_id":2,"purchase_date":"2023-11-13","amount_spend":84},{"user_id":5,"purchase_date":"2023-11-04","amount_spend":59}]}' },
]

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
  question: "For November 2023, list every Friday with its total purchases, including Fridays with none.",
  approaches: [
    { name: "Generate Fridays then fill totals", intuition: "Generate every Friday in November, then look up each date's total and use zero when there are no purchases.", time: "O(n + 30)", space: "O(n)" },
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
    <NovemberCalendar rows={step.rows} stage={step.phase === 'load' ? '' : 'friday'} />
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

export default function KnowledgeDerivedSqlVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <p>The calendar is built first, so every Friday appears even without purchases. Each Friday then receives its total, with zero as the default, and the rows are returned in date order.</p>} />
}
