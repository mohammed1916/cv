import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const cell = { minWidth: 36, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)' }

const definition = {
  number: '1463',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid as a JSON array of rows',
  url: 'https://leetcode.com/problems/cherry-pickup-ii/',
  complexity: 'O(rows * cols^2 * 9) time: each row checks every pair of columns against nine previous pairs. O(cols^2) space.',
  question: "Two robots collect cherries from a grid, moving down row by row; find the maximum total collected.",
  approaches: [
    { name: "Row-by-row DP over column pairs", intuition: "The state is the pair of columns where the two robots stand; try the nine legal moves from each pair.", time: "O(rows * cols^2 * 9)", space: "O(cols^2)" },
  ],
  examples: [
    { label: 'Mixed values, three rows', input: '[[4,1,3],[2,8,5],[6,0,9]]' },
    { label: 'Shared middle cell', input: '[[2,0,2],[0,10,0],[0,0,0]]' },
    { label: 'Tall board, two columns', input: '[[1,2],[3,4],[5,6],[7,8]]' },
    { label: 'Wide board, four rows', input: '[[9,2,7,1],[3,8,0,6],[5,1,9,2],[4,7,3,8]]' },
    { label: 'Zero-heavy board', input: '[[0,0,5],[0,7,0],[3,0,0]]' },
    { label: 'Largest board, 10 by 8', input: JSON.stringify(Array.from({ length: 10 }, (_, r) => Array.from({ length: 8 }, (_, c) => (r * 29 + c * 41 + 7) % 101))) },
  ],
}

const renderVisual = ({ run, step }) => {
    const { grid } = run.input
    const { row, table, best } = step.snapshot
    return <>
      <table aria-label="Grid" style={{ borderCollapse: 'collapse', marginBottom: 12 }}>
        <tbody>{grid.map((values, r) => <tr key={r}>{values.map((v, c) => <td key={c} style={{ ...cell, background: r === row ? 'var(--surface2)' : 'transparent' }}>{v}</td>)}</tr>)}</tbody>
      </table>
      <table aria-label="Best totals by robot columns" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th style={cell}>a \ b</th>{table.map((_, b) => <th key={b} style={cell}>{b}</th>)}</tr></thead>
        <tbody>{table.map((line, a) => <tr key={a}><th style={cell}>{a}</th>{line.map((v, b) => <td key={b} style={{ ...cell, background: v !== null && v === best ? 'var(--surface2)' : 'transparent' }}>{v === null ? '-' : v}</td>)}</tr>)}</tbody>
      </table>
      <p>{`Row ${row} is the current row. Best total: ${best}.`}</p>
    </>
  }
const renderReasoning = () => <>
    <p><strong>Two robots, one table:</strong> the state is the pair of columns, so each row is one table update.</p>
    <p><strong>Shared cell:</strong> when both robots stand in the same column, its cherries are counted once.</p>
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

export default function CherryPickupII() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
