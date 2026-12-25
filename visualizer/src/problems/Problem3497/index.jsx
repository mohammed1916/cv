import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const WORK_COLUMNS = ['user_id', 'activity_date', 'activity_type', 'activity_duration']
const RESULT_COLUMNS = ['user_id', 'trial_avg', 'paid_avg']

function RowTable({ label, rows, columns }) {
  return (
    <section>
      <h4>{label}</h4>
      {rows.length === 0 ? <p>No rows yet.</p> : (
        <table aria-label={label}>
          <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{rows.map((row, index) => (
            <tr key={index}>{columns.map(column => <td key={column}>{row[column] === null ? 'NULL' : String(row[column])}</td>)}</tr>
          ))}</tbody>
        </table>
      )}
    </section>
  )
}

function StageRail({ phases, active }) {
  return <ol aria-label="SQL stages" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
    {phases.map(phase => <li key={phase.id} aria-current={phase.id === active ? 'step' : undefined}
      style={{ border: '1px solid var(--surface2)', borderRadius: 6, padding: '4px 10px', background: phase.id === active ? 'var(--primary)' : 'var(--surface2)', color: phase.id === active ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
      <strong>{phase.label}</strong>
    </li>)}
  </ol>
}

const definition = {
  number: '3497',
  phases: [
    { id: 'load', label: 'Load', description: 'Read the activity rows.' },
    { id: 'trial', label: 'First trial', description: 'Find each user’s first trial date.' },
    { id: 'qualify', label: 'Qualify', description: 'Keep users with a paid row after the first trial.' },
    { id: 'average', label: 'Average', description: 'Average trial and paid durations per user.' },
    { id: 'output', label: 'Output', description: 'Return the rows ordered by user.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with user_activity rows (user_id, activity_date, activity_type trial or paid, activity_duration)',
  url: 'https://leetcode.com/problems/analyze-subscription-conversion/description/',
  complexity: 'O(r + u * r) time for r rows and u users in this small teaching trace. A production query can use one grouped pass.',
  question: "From a table of subscriptions, count the users who converted from trial to paid plans.",
  approaches: [
    { name: "Grouped pass", intuition: "Group rows by user and count the conversion events in one pass.", time: "O(r + u r)", space: "O(u)" },
  ],
  examples: [
    {
      label: 'Sample',
      input: '{"user_activity":[{"user_id":1,"activity_date":"2024-01-01","activity_type":"trial","activity_duration":10},{"user_id":1,"activity_date":"2024-01-03","activity_type":"trial","activity_duration":20},{"user_id":1,"activity_date":"2024-01-10","activity_type":"paid","activity_duration":30},{"user_id":2,"activity_date":"2024-02-01","activity_type":"trial","activity_duration":5},{"user_id":3,"activity_date":"2024-03-01","activity_type":"paid","activity_duration":40},{"user_id":3,"activity_date":"2024-03-05","activity_type":"trial","activity_duration":8},{"user_id":3,"activity_date":"2024-03-09","activity_type":"paid","activity_duration":12}]}',
    },
    {
      label: 'No conversion',
      input: '{"user_activity":[{"user_id":5,"activity_date":"2024-06-01","activity_type":"trial","activity_duration":6},{"user_id":5,"activity_date":"2024-06-04","activity_type":"trial","activity_duration":4}]}',
    },
    { label: 'Single trial row', input: '{"user_activity":[{"user_id":1,"activity_date":"2026-01-05","activity_type":"trial","activity_duration":12}]}' },
    { label: 'Equal durations tie', input: '{"user_activity":[{"user_id":4,"activity_date":"2026-02-01","activity_type":"trial","activity_duration":30},{"user_id":4,"activity_date":"2026-02-01","activity_type":"paid","activity_duration":30}]}' },
    { label: 'Largest integers', input: '{"user_activity":[{"user_id":2147483647,"activity_date":"2026-12-31","activity_type":"paid","activity_duration":2147483647}]}' },
    { label: 'Long run: 12 rows', input: '{"user_activity":[{"user_id":1,"activity_date":"2026-04-04","activity_type":"paid","activity_duration":67},{"user_id":2,"activity_date":"2026-03-21","activity_type":"paid","activity_duration":99},{"user_id":3,"activity_date":"2026-05-22","activity_type":"paid","activity_duration":99},{"user_id":4,"activity_date":"2026-03-05","activity_type":"trial","activity_duration":43},{"user_id":1,"activity_date":"2026-05-19","activity_type":"paid","activity_duration":91},{"user_id":2,"activity_date":"2026-06-17","activity_type":"paid","activity_duration":103},{"user_id":3,"activity_date":"2026-03-28","activity_type":"paid","activity_duration":25},{"user_id":4,"activity_date":"2026-06-05","activity_type":"paid","activity_duration":10},{"user_id":1,"activity_date":"2026-01-23","activity_type":"trial","activity_duration":54},{"user_id":2,"activity_date":"2026-01-16","activity_type":"paid","activity_duration":83},{"user_id":3,"activity_date":"2026-02-10","activity_type":"paid","activity_duration":15},{"user_id":4,"activity_date":"2026-04-22","activity_type":"trial","activity_duration":68}]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <StageRail phases={definition.phases} active={step.phase} />
    <RowTable label="Working rows" rows={step.rows} columns={WORK_COLUMNS} />
    <RowTable label="Result so far" rows={step.result} columns={RESULT_COLUMNS} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AnalyzeSubscriptionConversion() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A user converts only when a paid row falls after that user's first trial row. Users who never trial, or who pay only before trialling, drop out here.</p>
    <p>Averages are taken per user and per activity type, then rounded to two decimals.</p>
  </>} />
}
