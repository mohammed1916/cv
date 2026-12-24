import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1605',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with rows and cols (JSON)',
  url: 'https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/',
  complexity: 'O(m + n) steps and O(m * n) time to fill the grid: each step satisfies a row or a column.',
  question: "Build a grid that matches given row and column sums with non-negative values.",
  approaches: [
    { name: "Greedy fill of the minimum", intuition: "Repeatedly place the smaller of the remaining row and column sums and reduce both.", time: "O(m + n) steps", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Zero-demand row', input: '{"rows":[3,0,2],"cols":[1,4]}' },
    { label: 'Single cell', input: '{"rows":[6],"cols":[6]}' },
    { label: 'All demands zero', input: '{"rows":[0,0],"cols":[0,0,0]}' },
    { label: 'Single row', input: '{"rows":[9],"cols":[4,5]}' },
    { label: 'Single column', input: '{"rows":[2,3,4],"cols":[9]}' },
    { label: 'Tie leaves a zero cell', input: '{"rows":[2,3],"cols":[2,3]}' },
  ],
}

const renderVisual = ({ step }) => {
  const { rowLeft, colLeft, grid, i, j, placed } = step.snapshot
  const cell = { width: 56, height: 40, textAlign: 'center', border: '1px solid var(--border)', color: 'var(--text)' }
  return <>
    <table aria-label="Grid being filled" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
      <thead><tr><th />{colLeft.map((_, k) => <th key={k} style={{ color: k === j ? 'var(--primary)' : 'var(--text)' }}>col {k + 1}{k === j ? ' (j)' : ''}</th>)}<th>row left</th></tr></thead>
      <tbody>{grid.map((row, r) => <tr key={r}>
        <th style={{ color: r === i ? 'var(--primary)' : 'var(--text)' }}>row {r + 1}{r === i ? ' (i)' : ''}</th>
        {row.map((value, k) => <td key={k} style={{ ...cell,
          background: placed && placed.i === r && placed.j === k ? 'color-mix(in srgb, var(--success) 30%, transparent)' : r === i && k === j ? 'var(--surface2)' : 'transparent' }}>{value}</td>)}
        <td>{rowLeft[r]}</td>
      </tr>)}</tbody>
      <tfoot><tr><th>col left</th>{colLeft.map((v, k) => <td key={k} style={{ textAlign: 'center' }}>{v}</td>)}</tr></tfoot>
    </table>
    <p>{placed ? `Last placed value: ${placed.v} at (${placed.i + 1}, ${placed.j + 1}).` : 'No value placed in this step.'}</p>
    <p style={{ color: 'var(--text-muted)' }}>i marks the current row and j the current column. Whichever one is satisfied moves on; the other keeps its remainder.</p>
  </>
}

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

export default function FillMatrix() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Smaller demand first:</strong> placing the smaller of the two remaining demands satisfies at least one row or column exactly.</p>
      <p><strong>Totals stay equal:</strong> the remaining row total always equals the remaining column total, so the walk never gets stuck.</p>
      <p><strong>Edge notes:</strong> zero-demand lines stay empty, a single cell takes the whole demand, and an all-zero request yields an all-zero grid.</p>
    </>} />
}
