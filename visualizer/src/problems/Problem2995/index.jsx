import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'
import SessionLanes from './SessionLanes'
import edgeCaseData from './edgeCaseData.json'

const inputLabel = 'Object with a Sessions table'
const complexity = 'O(s * u) for s sessions and u users in the teaching loop. The visualizer caps Sessions at 12 rows.'
const examples = [{
  label: 'Sample',
  input: '{"Sessions":[{"user_id":1,"session_start":"2024-01-01 10:00:00","session_end":"2024-01-01 11:00:00","session_id":101,"session_type":"Viewer"},{"user_id":1,"session_start":"2024-01-02 09:00:00","session_end":"2024-01-02 10:00:00","session_id":102,"session_type":"Streamer"},{"user_id":1,"session_start":"2024-01-03 09:00:00","session_end":"2024-01-03 10:00:00","session_id":103,"session_type":"Streamer"},{"user_id":2,"session_start":"2024-01-01 08:00:00","session_end":"2024-01-01 09:00:00","session_id":201,"session_type":"Streamer"},{"user_id":2,"session_start":"2024-01-04 08:00:00","session_end":"2024-01-04 09:00:00","session_id":202,"session_type":"Viewer"},{"user_id":3,"session_start":"2024-01-05 12:00:00","session_end":"2024-01-05 13:00:00","session_id":301,"session_type":"Viewer"},{"user_id":4,"session_start":"2024-01-01 12:00:00","session_end":"2024-01-01 13:00:00","session_id":401,"session_type":"Viewer"},{"user_id":4,"session_start":"2024-01-04 12:00:00","session_end":"2024-01-04 13:00:00","session_id":402,"session_type":"Viewer"},{"user_id":4,"session_start":"2024-01-06 15:00:00","session_end":"2024-01-06 16:00:00","session_id":403,"session_type":"Streamer"},{"user_id":5,"session_start":"2024-01-02 07:00:00","session_end":"2024-01-02 08:00:00","session_id":501,"session_type":"Streamer"},{"user_id":5,"session_start":"2024-01-03 07:00:00","session_end":"2024-01-03 08:00:00","session_id":502,"session_type":"Streamer"}]}',
},
  { label: "Single viewer session", input: '{"Sessions":[{"user_id":1,"session_start":"2024-01-01 10:00:00","session_end":"2024-01-01 11:00:00","session_id":101,"session_type":"Viewer"}]}' },
  { label: "Streamer only", input: '{"Sessions":[{"user_id":2,"session_start":"2024-01-05 09:00:00","session_end":"2024-01-05 10:30:00","session_id":201,"session_type":"Streamer"},{"user_id":2,"session_start":"2024-01-06 09:00:00","session_end":"2024-01-06 10:00:00","session_id":202,"session_type":"Streamer"}]}' },
  { label: "Equal start times", input: '{"Sessions":[{"user_id":3,"session_start":"2024-01-07 12:00:00","session_end":"2024-01-07 13:00:00","session_id":301,"session_type":"Viewer"},{"user_id":4,"session_start":"2024-01-07 12:00:00","session_end":"2024-01-07 12:45:00","session_id":302,"session_type":"Streamer"}]}' },
  { label: "Long run: 12 sessions", input: '{"Sessions":[{"user_id":3,"session_start":"2024-02-12 02:00:00","session_end":"2024-02-12 04:00:00","session_id":500,"session_type":"Streamer"},{"user_id":1,"session_start":"2024-02-16 16:00:00","session_end":"2024-02-16 19:00:00","session_id":501,"session_type":"Viewer"},{"user_id":2,"session_start":"2024-02-20 03:00:00","session_end":"2024-02-20 04:00:00","session_id":502,"session_type":"Streamer"},{"user_id":1,"session_start":"2024-02-27 00:00:00","session_end":"2024-02-27 01:00:00","session_id":503,"session_type":"Viewer"},{"user_id":1,"session_start":"2024-02-27 08:00:00","session_end":"2024-02-27 11:00:00","session_id":504,"session_type":"Viewer"},{"user_id":3,"session_start":"2024-02-15 01:00:00","session_end":"2024-02-15 04:00:00","session_id":505,"session_type":"Streamer"},{"user_id":1,"session_start":"2024-02-25 06:00:00","session_end":"2024-02-25 07:00:00","session_id":506,"session_type":"Streamer"},{"user_id":1,"session_start":"2024-02-19 19:00:00","session_end":"2024-02-19 22:00:00","session_id":507,"session_type":"Viewer"},{"user_id":3,"session_start":"2024-02-15 08:00:00","session_end":"2024-02-15 11:00:00","session_id":508,"session_type":"Viewer"},{"user_id":2,"session_start":"2024-02-02 15:00:00","session_end":"2024-02-02 16:00:00","session_id":509,"session_type":"Viewer"},{"user_id":3,"session_start":"2024-02-11 18:00:00","session_end":"2024-02-11 19:00:00","session_id":510,"session_type":"Streamer"},{"user_id":2,"session_start":"2024-02-01 04:00:00","session_end":"2024-02-01 05:00:00","session_id":511,"session_type":"Streamer"}]}' },
]

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
  question: "Find the viewers who later became streamers, and count how many streams each one has after their first session.",
  approaches: [
    { name: "First session then count later streams", intuition: "Take each user's first session, and count their streamer sessions that start after it.", time: "O(n log n)", space: "O(n)" },
    { name: "Self-join", intuition: "Join sessions to later streamer sessions of the same user.", time: "O(n^2)", space: "O(n)" },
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
    <SessionLanes sessions={run.input.Sessions} firsts={step.phase === 'load' ? [] : (step.columns.includes('first_type') ? step.rows : [])} counted={step.columns.includes('sessions_count') ? step.rows : []} />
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

export default function SqlStageVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <p>The query first finds each user's earliest session, keeps the users who began as viewers, and counts streamer sessions that start after that first session. Users with no later streaming are dropped. The final rows are sorted by count, then user id, both descending.</p>} />
}
