import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm'

import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON array of rows, each row an array of integers (e.g. [[1, 2, 3], [4], [5, 6]])',
  url: 'https://leetcode.com/problems/diagonal-traverse-ii/',
  complexity: 'O(N) placement and reading for N values in total, plus a sort of the D distinct diagonal keys (D is at most N). O(N) space for the buckets.',
  question: "Return the values of a jagged matrix read in diagonal order.",
  approaches: [
    { name: "Bucket by diagonal index", intuition: "Group each value by row plus column, then read the buckets in order.", time: "O(N)", space: "O(N)" },
  ],
  examples: [
    { label: 'Staircase', input: '[[1, 2, 3], [4, 5], [6]]' },
    { label: 'Two short rows', input: '[[4, 9], [1]]' },
    { label: 'Negative and repeated', input: '[[-3, 0], [0, -3, 7]]' },
    { label: 'Tall column', input: '[[8], [6], [1]]' },
    { label: 'Wide row', input: '[[2, 5, 7, 1]]' },
  ],
}

function GridScene({ run, step }) {
  const snap = step.snapshot
  const rows = run.input
  const width = Math.max(...rows.map(row => row.length))
  const [ci, cj] = snap.cell ?? [-1, -1]
  return <>
    <table aria-label="Ragged grid, rows top to bottom" className="algorithm-sequence">
      <tbody>{rows.map((row, i) => <tr key={i}>
        <th>Row {i}</th>
        {Array.from({ length: width }, (_, j) => {
          if (j >= row.length) return <td key={j} />
          const onDiagonal = snap.diagonal >= 0 && i + j === snap.diagonal
          const current = i === ci && j === cj
          return <td key={j} data-current={current || undefined} className={onDiagonal ? 'is-active' : undefined}
            style={current ? { fontWeight: 700, outline: '2px solid currentColor' } : undefined}>{row[j]}</td>
        })}
      </tr>)}</tbody>
    </table>
    <p>Output so far: {snap.output.length ? snap.output.join(', ') : 'none yet'}</p>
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
  renderVisual: (item, run) => <GridScene run={run} step={run.frames.at(-1)} />,
}

export default function DiagonalTraverse() {
  return (
    <GuidedProblemWorkspace
      edgeCases={edgeCases}
      definition={definition}
      renderOverview={() => <OverviewVisual />}
      renderVisual={({ run, step }) => <GridScene run={run} step={step} />}
      renderReasoning={({ step }) => <>
        <p>{phases.find(p => p.id === step.phase)?.description}</p>
        <p>Cells that share a row index plus a column index lie on one diagonal. Collecting values top to bottom fills each bucket in the reverse of the required order, so each bucket is emitted backwards.</p>
      </>}
    />
  )
}
