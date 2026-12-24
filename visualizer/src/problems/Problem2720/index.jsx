import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = 'Object with a Friends table (user1, user2), one row per friendship'
const complexity = 'O(n log n) for the sort of users plus one pass over the friendships. The visualizer caps the table at 12 rows.'
const examples = [{
  label: 'Sample',
  input: '{"Friends":[{"user1":1,"user2":2},{"user1":1,"user2":3},{"user1":2,"user2":3},{"user1":4,"user2":1},{"user1":5,"user2":6}]}',
},
  { label: 'Single friendship', input: '{"Friends":[{"user1":1,"user2":2}]}' },
  { label: 'Star network tie', input: '{"Friends":[{"user1":1,"user2":2},{"user1":1,"user2":3},{"user1":1,"user2":4}]}' },
  { label: 'Two disjoint pairs', input: '{"Friends":[{"user1":5,"user2":9},{"user1":3,"user2":8}]}' },
  { label: 'Long run: 12 friendships', input: '{"Friends":[{"user1":10,"user2":9},{"user1":6,"user2":1},{"user1":8,"user2":3},{"user1":6,"user2":7},{"user1":2,"user2":3},{"user1":8,"user2":5},{"user1":6,"user2":5},{"user1":2,"user2":7},{"user1":8,"user2":9},{"user1":6,"user2":3},{"user1":6,"user2":9},{"user1":10,"user2":1}]}' },]
const reasoning = 'A friendship counts for both people, so each row adds one to each user. The denominator in this teaching version is the number of distinct users named in the table. User 1 has three friends out of six users, which is 50 percent.'

const definition = {
  question: "Given a friendship table, find the popularity percentage of each user, the share of other users who are friends with them.",
  approaches: [
    { name: "Count friendships per user", intuition: "Count each user's friends and divide by the number of other users.", time: "O(n log n)", space: "O(n)" },
  ],
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
}

function Rows({ columns = [], rows = [] }) {
  return <div style={{ overflowX: 'auto' }}>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column}>{String(row[column] ?? '')}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

// One chip per SQL stage, in the order the query runs, with the current stage filled.
function StageStrip({ phases = [], current }) {
  const at = Math.max(0, phases.findIndex(p => p.id === current))
  return <ol aria-label="SQL stages" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: '0 0 12px' }}>
    {phases.map((p, i) => <li key={p.id} aria-current={p.id === current ? 'step' : undefined} style={{
      padding: '4px 10px', borderRadius: 6, fontSize: 13, color: 'var(--text)',
      border: p.id === current ? '2px solid var(--primary)' : '1px solid var(--border)',
      background: i <= at ? 'var(--primary-glow)' : 'var(--surface)', opacity: i <= at ? 1 : 0.6,
    }}>{p.label}</li>)}
  </ol>
}

const renderVisual = ({ run, step }) => <>
    <StageStrip phases={definition.phases} current={step.phase} />
    <Rows columns={step.columns} rows={step.rows} />
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function PopularityPercentage() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <p>{reasoning}</p>} />
}
