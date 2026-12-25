import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'
import { meta } from './meta'
import edgeCaseData from './edgeCaseData.json'

const inputLabel = "JSON object with an Orders table"
const complexity = "One pass over the compressed rows, keeping two running sums."
const SAMPLE = {
  "Orders": [
    {
      "item_count": 2,
      "order_occurrences": 3
    },
    {
      "item_count": 4,
      "order_occurrences": 1
    },
    {
      "item_count": 5,
      "order_occurrences": 2
    }
  ]
}
const examples = [
  { label: 'Teaching sample', input: JSON.stringify(SAMPLE) },
  { label: "Single compressed row", input: '{"Orders":[{"item_count":3,"order_occurrences":2}]}' },
  { label: "Zero items", input: '{"Orders":[{"item_count":0,"order_occurrences":4},{"item_count":2,"order_occurrences":1}]}' },
  { label: "Equal rows", input: '{"Orders":[{"item_count":5,"order_occurrences":3},{"item_count":5,"order_occurrences":3}]}' },
  { label: "Long run: 12 rows", input: '{"Orders":[{"item_count":20,"order_occurrences":4},{"item_count":18,"order_occurrences":7},{"item_count":17,"order_occurrences":7},{"item_count":10,"order_occurrences":9},{"item_count":8,"order_occurrences":8},{"item_count":15,"order_occurrences":3},{"item_count":20,"order_occurrences":1},{"item_count":14,"order_occurrences":7},{"item_count":20,"order_occurrences":5},{"item_count":4,"order_occurrences":4},{"item_count":0,"order_occurrences":5},{"item_count":13,"order_occurrences":6}]}' },
]

const definition = {
  number: meta.number,
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  sql,
  python,
  inputLabel,
  complexity,
  examples,
  question: "Compute the mean number of items per order from compressed order counts.",
  approaches: [
    { name: "Weighted average", intuition: "Multiply each item count by its occurrences, sum, and divide by the total occurrences, rounded to two decimals.", time: "O(n)", space: "O(1)" },
  ],
}

function Table({ columns, rows }) {
  if (!rows.length) return <p>No rows at this step.</p>
  return <div style={{ overflowX: 'auto' }}>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>
        {columns.map(column => <td key={column}>{row[column] === null || row[column] === undefined ? 'NULL' : String(row[column])}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <section aria-label="Table state">
      <h3>Working table</h3>
      <p>{step?.message}</p>
      <Table columns={step?.columns ?? []} rows={step?.rows ?? []} />
      <h3>Result</h3>
      {step?.phase === 'done'
        ? <Table columns={step.columns} rows={run.result} />
        : <p>The result is written at the final step.</p>}
    </section>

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

export default function KnowledgeDerivedSqlProblem() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>This is a knowledge-derived teaching model. The sample tables were invented for this visualization.</p>
    </>} />
}
