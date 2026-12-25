import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2022',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Flat array with m and n (JSON)',
  url: 'https://leetcode.com/problems/convert-1d-array-into-2d-array/',
  complexity: 'O(m * n) time to copy every value once.',
  question: "Turn a one-dimensional array into a two-dimensional array with a given number of rows and columns, filling row by row.",
  approaches: [
    { name: "Index arithmetic", intuition: "Place element i at row floor(i / n) and column i mod n.", time: "O(mn)", space: "O(mn)" },
  ],
  examples: [
    { label: 'Three by two', input: '{"original":[5,6,7,8,9,10],"m":3,"n":2}' },
    { label: 'One column', input: '{"original":[4,9,2],"m":3,"n":1}' },
    { label: 'Mismatch', input: '{"original":[1,2,3],"m":2,"n":2}' },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { original, m, n, rows, r, ok } = step.snapshot
    return <>
      <IndexedSequence
        label="Flat array; the row being copied is shaded"
        length={original.length}
        valueAt={i => original[i]}
        roleAt={i => (ok && r >= 0 && i >= r * n && i < (r + 1) * n ? 'row ' + r : '')}
      />
      {ok ? <table aria-label="Constructed grid" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
        <tbody>{Array.from({ length: m }, (_, row) => <tr key={row}>
          {Array.from({ length: n }, (_, col) => <td key={col} style={{ border: '1px solid var(--border)', padding: '2px 8px', fontFamily: 'monospace', textAlign: 'center' }}>
            {rows[row] ? rows[row][col] : ''}
          </td>)}
        </tr>)}</tbody>
      </table> : <p>{original.length} values cannot fill {m} x {n}.</p>}
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function Convert1dTo2d() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>Reading the flat array in order and cutting it every n values fills the grid row by row; the total count must equal m times n.</p>}
    />
  )
}
