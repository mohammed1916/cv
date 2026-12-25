import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'
import { meta } from './meta'

const inputLabel = 'JSON object with a Fraud list of {policy_id, state, fraud_score} rows'
const complexity = 'O(n log n) time for the sorts, where n is the number of policies.'
const examples = [
  {
    label: 'Teaching sample',
    input: JSON.stringify({ Fraud: [
      { policy_id: 1, state: 'NY', fraud_score: 90 }, { policy_id: 2, state: 'NY', fraud_score: 40 },
      { policy_id: 3, state: 'NY', fraud_score: 75 }, { policy_id: 4, state: 'NY', fraud_score: 60 },
      { policy_id: 10, state: 'NY', fraud_score: 20 }, { policy_id: 11, state: 'NY', fraud_score: 20 },
      { policy_id: 12, state: 'NY', fraud_score: 5 }, { policy_id: 13, state: 'NY', fraud_score: 65 },
      { policy_id: 5, state: 'CA', fraud_score: 88 }, { policy_id: 6, state: 'CA', fraud_score: 10 },
      { policy_id: 7, state: 'CA', fraud_score: 88 }, { policy_id: 8, state: 'CA', fraud_score: 33 },
      { policy_id: 9, state: 'TX', fraud_score: 50 },
    ] }),
  },
  { label: 'Small state', input: JSON.stringify({ Fraud: [{ policy_id: 9, state: 'TX', fraud_score: 50 }] }) },
  { label: 'Single policy', input: '{"Fraud":[{"policy_id":1,"state":"NY","fraud_score":0}]}' },
  { label: 'Equal scores', input: '{"Fraud":[{"policy_id":1,"state":"CA","fraud_score":5},{"policy_id":2,"state":"TX","fraud_score":5},{"policy_id":3,"state":"NY","fraud_score":5}]}' },
  { label: 'Long run: 16 policies', input: '{"Fraud":[{"policy_id":1,"state":"CA","fraud_score":46},{"policy_id":2,"state":"NY","fraud_score":72},{"policy_id":3,"state":"CA","fraud_score":40},{"policy_id":4,"state":"NY","fraud_score":72},{"policy_id":5,"state":"CA","fraud_score":22},{"policy_id":6,"state":"NY","fraud_score":87},{"policy_id":7,"state":"CA","fraud_score":87},{"policy_id":8,"state":"NY","fraud_score":77},{"policy_id":9,"state":"CA","fraud_score":77},{"policy_id":10,"state":"NY","fraud_score":43},{"policy_id":11,"state":"CA","fraud_score":9},{"policy_id":12,"state":"NY","fraud_score":51},{"policy_id":13,"state":"CA","fraud_score":79},{"policy_id":14,"state":"NY","fraud_score":63},{"policy_id":15,"state":"CA","fraud_score":86},{"policy_id":16,"state":"NY","fraud_score":37}]}' },
]

const definition = { number: meta.number, phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel, complexity, examples,
  question: "Find the fraud policies in the top five percent by score within each state.",
  approaches: [
    { name: "Rank then keep top share", intuition: "Rank policies inside each state by score and keep the ones within the top five percent of the group size.", time: "O(n log n)", space: "O(n)" },
  ],
}

function RowTable({ step }) {
  const { columns, rows } = step
  return <div style={{ overflowX: 'auto' }} role="region" aria-label="Current rows">
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.length === 0
        ? <tr><td colSpan={columns.length}>No rows</td></tr>
        : rows.map((row, index) => <tr key={index}>
          {columns.map(column => <td key={column}>{row[column] === null ? 'NULL' : String(row[column])}</td>)}
        </tr>)}</tbody>
    </table>
  </div>
}

const renderVisualStep = ({ step }) => <RowTable step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TopPercentileFraud() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisualStep}
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>Ties are broken by policy_id so the rank is deterministic. The sample table was invented for this visualization.</p>
    </>} />
}
