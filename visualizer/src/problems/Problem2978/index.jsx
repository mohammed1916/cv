import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'
import { meta } from './meta'
import edgeCaseData from './edgeCaseData.json'

const inputLabel = "JSON object with a Coordinates table"
const complexity = "One grouping pass, then a partner lookup per distinct point; the teaching trace uses plain scans for clarity."
const SAMPLE = {
  "Coordinates": [
    {
      "X": 1,
      "Y": 2
    },
    {
      "X": 2,
      "Y": 1
    },
    {
      "X": 3,
      "Y": 3
    },
    {
      "X": 4,
      "Y": 4
    },
    {
      "X": 4,
      "Y": 4
    },
    {
      "X": 5,
      "Y": 6
    },
    {
      "X": 6,
      "Y": 5
    },
    {
      "X": 7,
      "Y": 8
    },
    {
      "X": 9,
      "Y": 9
    }
  ]
}
const examples = [
  { label: 'Teaching sample', input: JSON.stringify(SAMPLE) },
  { label: "Single point", input: '{"Coordinates":[{"X":4,"Y":4}]}' },
  { label: "Repeated point and mirror", input: '{"Coordinates":[{"X":1,"Y":2},{"X":2,"Y":1},{"X":1,"Y":2}]}' },
  { label: "No mirror pair", input: '{"Coordinates":[{"X":1,"Y":5},{"X":2,"Y":3},{"X":3,"Y":9}]}' },
  { label: "Boundary values across the axes", input: '{"Coordinates":[{"X":1000,"Y":0},{"X":0,"Y":1000}]}' },
  { label: "Long run: 12 points", input: '{"Coordinates":[{"X":5,"Y":6},{"X":5,"Y":2},{"X":6,"Y":4},{"X":5,"Y":3},{"X":5,"Y":4},{"X":2,"Y":2},{"X":3,"Y":4},{"X":5,"Y":6},{"X":6,"Y":4},{"X":1,"Y":2},{"X":6,"Y":4},{"X":2,"Y":3}]}' },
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
  question: "Return the coordinate pairs that have a mirror pair across the diagonal, including repeated points on the diagonal.",
  approaches: [
    { name: "Count points then self-join mirror", intuition: "Count each point, join each point with its mirror, and keep the pairs that are present.", time: "O(n)", space: "O(n)" },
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
