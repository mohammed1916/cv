import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases, examples, complexity, inputLabel } from './algorithm'

const definition = {
  question: "Find actors and directors who worked together at least three times.",
  approaches: [
    { name: "Join and group in SQL", intuition: "Group collaborations by actor and director pair and keep pairs with at least three rows.", time: "O(n)", space: "O(p)" },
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

export default function KnowledgeDerivedSqlVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <ol aria-label="Query stages" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: '0 0 8px' }}>
      {[['FROM ActorDirector', 'load'],
      ['GROUP BY and HAVING', 'group'],
      ['ORDER BY', 'done']].map(([label, id]) => <li key={id} style={{
        padding: '4px 8px', border: '1px solid var(--border)', color: 'var(--text)', fontFamily: 'monospace', fontSize: 12,
        background: step.phase === id ? 'var(--primary)' : 'transparent', fontWeight: step.phase === id ? 700 : 400,
      }}>{label}</li>)}
    </ol>
    <Rows columns={step.columns} rows={step.rows} />
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>} renderReasoning={() => <p>Each step shows the rows the query holds at that moment: load, reshape, filter, then the final output.</p>} />
}
