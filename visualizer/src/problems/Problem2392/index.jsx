import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Grid', description: 'Start with an empty k by k grid.' },
    { id: 'graph', label: 'Conditions', description: 'Read the row and column conditions as prerequisite lists.' },
    { id: 'rows', label: 'Row order', description: 'Topologically sort the values for the rows.' },
    { id: 'cols', label: 'Column order', description: 'Topologically sort the values for the columns.' },
    { id: 'place', label: 'Place', description: 'Put each value at its row and column.' },
    { id: 'fail', label: 'Cycle', description: 'A cycle means no matrix can satisfy the conditions.' },
    { id: 'done', label: 'Complete', description: 'Report the matrix.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with k, row_conditions and col_conditions (JSON)',
  url: 'https://leetcode.com/problems/build-a-matrix-with-conditions/',
  complexity: 'O(k^2 + conditions) time with two topological sorts. The visualization caps k at 6.',
  question: "Place numbers in a k by k matrix so that each row and column obeys the given ordering conditions, using each number once.",
  approaches: [
    { name: "Two topological sorts", intuition: "Sort the row conditions and the column conditions topologically, then place each number at its row and column positions.", time: "O(k^2 + conditions)", space: "O(k^2)" },
  ],
  examples: [
    { label: 'Two chains', input: '{"k":3,"row_conditions":[[2,1],[3,1]],"col_conditions":[[1,3]]}' },
    { label: 'Cycle', input: '{"k":3,"row_conditions":[[1,2],[2,3],[3,1]],"col_conditions":[[2,1]]}' },
    { label: 'Single value', input: '{"k":1,"row_conditions":[],"col_conditions":[]}' },
    { label: 'Repeated row condition', input: '{"k":2,"row_conditions":[[1,2],[1,2]],"col_conditions":[[2,1]]}' },
    { label: 'Largest k, chain of conditions', input: '{"k":6,"row_conditions":[[1,2],[2,3],[3,4],[4,5],[5,6]],"col_conditions":[[6,1],[2,6],[3,5]]}' },
    { label: 'Long run: 8 pairs each', input: '{"k":6,"row_conditions":[[3,4],[6,3],[3,5],[2,6],[5,2],[5,3],[3,2],[5,2]],"col_conditions":[[5,1],[3,4],[2,6],[4,2],[1,6],[1,4],[6,5],[3,5]]}' },
  ],
}

// Prerequisite map: for each value, the values that must sit above it (rows) or left of it (columns).
function prerequisites(pairs, k) {
  return Array.from({ length: k }, (_, i) => i + 1).map(v => ({ v, needs: pairs.filter(([, below]) => below === v).map(([above]) => above) }))
}

function PrereqList({ title, map, processed }) {
  return <section className="algorithm-sequence" aria-label={title}>
    <h3>{title}</h3>
    <ul>{map.map(({ v, needs }) => <li key={v} data-role={processed.includes(v) ? 'done' : ''}>
      <strong>{v}</strong> {'→'} {needs.length ? `needs ${needs.join(', ')} first` : 'no prerequisites'}{processed.includes(v) ? ' (placed)' : ''}
    </li>)}</ul>
  </section>
}

const renderVisualStep = ({ run, step }) => <>
    <PrereqList title="Row prerequisites" map={prerequisites(run.input.row_conditions, run.input.k)} processed={step.rows} />
    <PrereqList title="Column prerequisites" map={prerequisites(run.input.col_conditions, run.input.k)} processed={step.cols} />
    <IndexedSequence label="Row order" length={step.rows.length} valueAt={i => step.rows[i]} active={step.phase === 'rows' ? step.rows.length - 1 : -1} />
    <IndexedSequence label="Column order" length={step.cols.length} valueAt={i => step.cols[i]} active={step.phase === 'cols' ? step.cols.length - 1 : -1} />
    <table aria-label="Matrix">
      <tbody>{step.grid.map((row, i) => <tr key={i}>{row.map((v, j) => <td key={j}>{v || '·'}</td>)}</tr>)}</tbody>
    </table>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function BuildMatrixWithConditions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Row conditions only involve the row positions, and column conditions only involve the column positions. Each value gets its row from one order and its column from the other.</p>
    <p>A value is placed only after everything that must sit above it has been ordered. If either set of conditions forms a cycle, no ordering exists and the answer is empty.</p>
  </>} />
}
