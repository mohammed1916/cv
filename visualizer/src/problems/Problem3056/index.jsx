import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'
import { meta } from './meta'

const inputLabel = 'JSON object with Activities and Age lists'
const complexity = 'O(n + m) time with a hash join on user_id, where n and m are the activity and age row counts.'
const examples = [
  {
    label: 'Teaching sample',
    input: JSON.stringify({
      Activities: [
        { activity_id: 1, user_id: 1, activity_type: 'send', time_spent: 10 },
        { activity_id: 2, user_id: 1, activity_type: 'open', time_spent: 30 },
        { activity_id: 3, user_id: 1, activity_type: 'chat', time_spent: 5 },
        { activity_id: 4, user_id: 2, activity_type: 'send', time_spent: 20 },
        { activity_id: 5, user_id: 2, activity_type: 'open', time_spent: 20 },
        { activity_id: 6, user_id: 3, activity_type: 'send', time_spent: 5 },
        { activity_id: 7, user_id: 3, activity_type: 'open', time_spent: 15 },
        { activity_id: 8, user_id: 4, activity_type: 'open', time_spent: 40 },
        { activity_id: 9, user_id: 5, activity_type: 'send', time_spent: 10 },
        { activity_id: 10, user_id: 5, activity_type: 'chat', time_spent: 10 },
      ],
      Age: [
        { age_bucket: 'teen', user_id: 1 }, { age_bucket: 'teen', user_id: 2 },
        { age_bucket: 'adult', user_id: 3 }, { age_bucket: 'adult', user_id: 4 }, { age_bucket: 'adult', user_id: 5 },
      ],
    }),
  },
  {
    label: 'Only other types',
    input: JSON.stringify({
      Activities: [{ activity_id: 1, user_id: 1, activity_type: 'chat', time_spent: 9 }],
      Age: [{ age_bucket: 'teen', user_id: 1 }],
    }),
  },
  { label: 'Single user', input: '{"Activities":[{"activity_id":1,"user_id":1,"activity_type":"send","time_spent":1}],"Age":[{"age_bucket":"18-24","user_id":1}]}' },
  { label: 'No age data', input: '{"Activities":[{"activity_id":1,"user_id":2,"activity_type":"open","time_spent":4}],"Age":[]}' },
  { label: 'Long run: 14 activities', input: '{"Activities":[{"activity_id":1,"user_id":4,"activity_type":"scroll","time_spent":9},{"activity_id":2,"user_id":5,"activity_type":"send","time_spent":12},{"activity_id":3,"user_id":5,"activity_type":"scroll","time_spent":35},{"activity_id":4,"user_id":2,"activity_type":"scroll","time_spent":38},{"activity_id":5,"user_id":3,"activity_type":"open","time_spent":25},{"activity_id":6,"user_id":2,"activity_type":"open","time_spent":52},{"activity_id":7,"user_id":5,"activity_type":"scroll","time_spent":23},{"activity_id":8,"user_id":2,"activity_type":"open","time_spent":46},{"activity_id":9,"user_id":3,"activity_type":"open","time_spent":57},{"activity_id":10,"user_id":2,"activity_type":"scroll","time_spent":40},{"activity_id":11,"user_id":4,"activity_type":"scroll","time_spent":27},{"activity_id":12,"user_id":3,"activity_type":"send","time_spent":50},{"activity_id":13,"user_id":3,"activity_type":"scroll","time_spent":1},{"activity_id":14,"user_id":3,"activity_type":"open","time_spent":52}],"Age":[{"age_bucket":"18-24","user_id":1},{"age_bucket":"25-34","user_id":2},{"age_bucket":"18-24","user_id":3},{"age_bucket":"25-34","user_id":4},{"age_bucket":"18-24","user_id":5},{"age_bucket":"25-34","user_id":1},{"age_bucket":"18-24","user_id":2},{"age_bucket":"25-34","user_id":3},{"age_bucket":"18-24","user_id":4},{"age_bucket":"25-34","user_id":5}]}' },
]

const definition = { number: meta.number, phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel, complexity, examples,
  question: "Compute the share of time each age bucket spends on send and open activities.",
  approaches: [
    { name: "Conditional aggregation", intuition: "Sum time per age bucket for each activity type and divide the send and open totals by the overall total.", time: "O(n)", space: "O(n)" },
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

export default function SnapsAnalysis() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisualStep}
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>This is a knowledge-derived teaching model. The sample tables were invented for this visualization and are not the official statement.</p>
    </>} />
}
