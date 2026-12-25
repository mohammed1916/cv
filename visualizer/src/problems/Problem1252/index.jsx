import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1252',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Matrix size and increment pairs (JSON)',
  url: 'https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/',
  complexity: 'O(q + m * n) time for q operations on an m by n matrix, and O(m + n) space for the two counter arrays.',
  question: "After applying increment operations to rows and columns, count the cells with odd values.",
  approaches: [
    { name: "Row and column parity counters", intuition: "Track the parity of each row and column; a cell is odd when its row and column parities differ.", time: "O(q + m x n)", space: "O(m + n)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"m":3,"n":4,"indices":[[0,1],[2,3],[2,0]]}' },
    { label: 'Same cell twice', input: '{"m":2,"n":2,"indices":[[1,1],[1,1]]}' },
    { label: 'Single cell', input: '{"m":1,"n":1,"indices":[[0,0]]}' },
    { label: 'Largest grid', input: '{"m":8,"n":8,"indices":[[0,0],[7,7],[0,7],[7,0],[3,4]]}' },
    { label: 'Full row', input: '{"m":1,"n":4,"indices":[[0,0],[0,1],[0,2],[0,3]]}' },
    { label: 'Long run: 12 cells on 8 by 8', input: '{"m":8,"n":8,"indices":[[5,0],[5,3],[1,2],[7,4],[1,5],[3,4],[0,5],[5,7],[3,5],[1,0],[6,2],[2,4]]}' },
  ],
}

export default function CellsWithOddValues() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const { rows, cols, scanRow } = step.snapshot
    return <>
      <table aria-label="Parity grid" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
        <thead><tr><th>row \ col</th>{cols.map((cv, c) => <th key={c}>c{c}: {cv}</th>)}</tr></thead>
        <tbody>{rows.map((rv, r) => <tr key={r}><th>r{r}: {rv}</th>{cols.map((cv, c) => {
          const odd = (rv + cv) % 2 === 1
          return <td key={c} data-cell={`${r},${c}`} style={{
            width: 56, height: 36, textAlign: 'center', border: '1px solid var(--border)',
            background: odd ? 'color-mix(in srgb, var(--primary) 30%, transparent)' : 'transparent', color: 'var(--text)',
            outline: scanRow === r ? '2px solid var(--text)' : 'none',
          }}>{rv + cv}</td>
        })}</tr>)}</tbody>
      </table>
      <p>Highlighted cells are odd. Row counters: {rows.join(', ')}. Column counters: {cols.join(', ')}.</p>
    </>
  }} renderReasoning={() => <>
    <p><strong>Parity shortcut:</strong> an operation adds one to a whole row or column, so every cell's value is the row counter plus the column counter. The matrix itself never has to be built.</p>
    <p><strong>Odd sums:</strong> the sum of two integers is odd exactly when their parities differ, so only the counters' parity matters.</p>
  </>} />
}
