import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = 'Object with a Candidates table'
const complexity = 'O(r log r) for r skill rows, dominated by sorting the candidate ids. The visualizer caps Candidates at 12 rows.'
const examples = [{
  label: 'Sample',
  input: '{"Candidates":[{"candidate_id":1,"skill":"Python"},{"candidate_id":1,"skill":"Tableau"},{"candidate_id":1,"skill":"PostgreSQL"},{"candidate_id":2,"skill":"Python"},{"candidate_id":3,"skill":"PostgreSQL"},{"candidate_id":3,"skill":"Tableau"},{"candidate_id":3,"skill":"Python"},{"candidate_id":4,"skill":"Python"},{"candidate_id":4,"skill":"Tableau"},{"candidate_id":4,"skill":"PostgreSQL"},{"candidate_id":5,"skill":"Python"},{"candidate_id":5,"skill":"Python"}]}',
},
  { label: 'Single candidate', input: '{"Candidates":[{"candidate_id":1,"skill":"python"}]}' },
  { label: 'Equal skills', input: '{"Candidates":[{"candidate_id":3,"skill":"sql"},{"candidate_id":1,"skill":"sql"},{"candidate_id":2,"skill":"sql"}]}' },
  { label: 'Long run: 12 candidates', input: '{"Candidates":[{"candidate_id":1,"skill":"sql"},{"candidate_id":2,"skill":"python"},{"candidate_id":3,"skill":"python"},{"candidate_id":4,"skill":"python"},{"candidate_id":5,"skill":"sql"},{"candidate_id":6,"skill":"sql"},{"candidate_id":7,"skill":"go"},{"candidate_id":8,"skill":"go"},{"candidate_id":9,"skill":"sql"},{"candidate_id":10,"skill":"python"},{"candidate_id":11,"skill":"python"},{"candidate_id":12,"skill":"sql"}]}' },
]

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
  question: "Find candidates who have every one of the three required skills.",
  approaches: [
    { name: "Count distinct required skills", intuition: "Filter to the required skills, count the distinct ones per candidate, and keep those that match all three.", time: "O(n)", space: "O(n)" },
    { name: "Self-join per skill", intuition: "Join the candidate rows for each required skill and intersect them.", time: "O(n)", space: "O(n)" },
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

const renderVisualStep = ({ run, step }) => <>
    <Rows columns={step.columns} rows={step.rows} />
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KnowledgeDerivedSqlVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <p>Rows that name other skills are ignored. Each candidate is then counted by distinct required skill, so a repeated skill does not count twice, and only candidates with all three remain.</p>} />
}
