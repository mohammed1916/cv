import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EXAMPLES } from './learningSteps'

const definition = {
  number: '1572',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Square matrix as rows (JSON)',
  url: 'https://leetcode.com/problems/matrix-diagonal-sum/',
  complexity: 'O(n) time and O(1) extra space: one pass that adds two cells per row.',
  question: 'Sum the matrix diagonals without counting the centre twice.',
  intuition: 'Walk the rows once. Each row contributes its main-diagonal cell and its mirror cell, and an odd grid shares one centre cell between the two diagonals, so that cell is counted once.',
  approaches: [
    { name: 'Two diagonals per row', intuition: 'Add the main and anti diagonal cells in each row and remove the centre if it is counted twice.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: EXAMPLES,
}

const renderVisual = ({ run, step }) => {
      const { total, counted, row, col } = step.snapshot
      const mat = run.input
      const n = mat.length
      const isCounted = (r, c) => counted.some(([cr, cc]) => cr === r && cc === c)
      return <>
        <table aria-label="Matrix cells" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
          <tbody>
            {mat.map((rowValues, r) => <tr key={r}>
              {rowValues.map((v, c) => {
                const active = r === row && c === col
                const diag = r === c || r + c === n - 1
                return <td key={c} style={{
                  width: 44, height: 40, textAlign: 'center', border: `${active ? 2 : 1}px solid ${active ? 'var(--text)' : 'var(--border)'}`,
                  background: isCounted(r, c) ? 'color-mix(in srgb, var(--primary) 35%, transparent)' : diag ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
                }}>{v}</td>
              })}
            </tr>)}
          </tbody>
        </table>
        <p>Highlighted cells are already in the total. Shaded cells lie on a diagonal.</p>
        <p>Diagonal total so far: <strong>{total}</strong></p>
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

export default function MatrixDiagonalSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Two diagonals:</strong> the main diagonal is the cells where row equals column; the other is where row plus column equals n - 1.</p>
      <p><strong>Shared centre:</strong> in an odd grid the diagonals cross in one cell, so that cell is added only once.</p>
    </>} />
}
