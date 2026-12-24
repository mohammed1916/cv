import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { sql, code, python, phases, inputLabel, complexity, examples, buildTrace, parseInput } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
  question: "Return the ids of tweets whose content is longer than fifteen characters.",
  approaches: [
    { name: "Filter each row", intuition: "Scan the rows and keep those whose content is over fifteen characters.", time: "O(n)", space: "O(1)" },
  ],
}

// The query as clauses: the clause that is running at this step is highlighted.
const CLAUSES = [
  { line: 1, text: 'SELECT tweet_id' },
  { line: 2, text: 'FROM Tweets' },
  { line: 3, text: 'WHERE CHAR_LENGTH(content) > 15' },
  { line: 4, text: 'ORDER BY tweet_id' },
]

const STATUS_STYLE = {
  kept: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  dropped: { background: 'var(--surface2)', color: 'var(--text-muted, var(--text))' },
  checking: { border: '2px solid var(--primary)' },
  waiting: { color: 'var(--text-muted, var(--text))' },
}

function Rows({ columns = [], rows = [] }) {
  return <div style={{ overflowX: 'auto' }}>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index} style={STATUS_STYLE[row.status] ?? undefined}>
        {columns.map(column => <td key={column}>{String(row[column] ?? '')}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <ol aria-label="Query clauses" style={{ listStyle: 'none', padding: 0, margin: '0 0 10px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {CLAUSES.map(clause => <li key={clause.line} aria-current={step.activeLine === clause.line ? 'step' : undefined} style={{
        fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6,
        border: `2px solid ${step.activeLine === clause.line ? 'var(--primary)' : 'var(--border)'}`,
        background: step.activeLine === clause.line ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
      }}>{clause.text}</li>)}
    </ol>
    <Rows columns={step.columns} rows={step.rows} />
    <output aria-label="Query output" style={{ display: 'block', marginTop: 10 }}>{step.phase === 'done' ? `Output ids: ${run.result.join(', ') || 'none'}` : `Kept so far: ${step.kept.join(', ') || 'none'}`}</output>
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function InvalidTweets() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Filter each row:</strong> the WHERE clause decides row by row, so the length of the content is the only thing that matters.</p>
    <p><strong>Boundary:</strong> the rule is a strict comparison, so content of exactly fifteen characters is dropped.</p>
  </>} />
}
