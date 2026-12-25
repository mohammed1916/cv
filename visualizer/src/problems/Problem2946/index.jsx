import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Shift amount', description: 'Reduce k modulo the row length.' },
    { id: 'row', label: 'Shift rows', description: 'Even rows move right, odd rows move left, then compare.' },
    { id: 'done', label: 'Complete', description: 'Report whether the matrix is unchanged.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with mat and k',
  url: 'https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/',
  complexity: 'O(mn) time to shift and compare each row once. The visualization caps the matrix at 6 by 6.',
  question: "Decide whether a matrix stays the same after cyclically shifting even rows left and odd rows right by k.",
  approaches: [
    { name: "Compare each row with its shift", intuition: "Shift each row by k modulo its length in the correct direction and compare with the original.", time: "O(mn)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three by three grid, k of four', input: '{"mat":[[9,4,7],[1,8,3],[6,2,5]],"k":4}' },
    { label: 'Example 2', input: '{"mat":[[2,2],[1,3]],"k":3}' },
    { label: 'Single cell', input: '{"mat":[[7]],"k":1}' },
    { label: 'Equal cells', input: '{"mat":[[4,4],[4,4]],"k":3}' },
    { label: 'Largest 6 by 6 with extremes', input: '{"mat":[[1,25,1,25,1,25],[25,1,25,1,25,1],[1,25,1,25,1,25],[25,1,25,1,25,1],[1,25,1,25,1,25],[25,1,25,1,25,1]],"k":20}' },
    { label: 'Long run: 6 by 6', input: '{"mat":[[14,24,4,6,17,4],[15,8,14,1,17,17],[25,4,7,12,3,2],[20,21,7,11,15,9],[13,11,12,23,15,16],[6,4,3,25,25,2]],"k":13}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <MatrixGrid label="Original matrix" matrix={run.input.mat} activeCell={step.row >= 0 ? { row: step.row, col: 0 } : null}
      highlightedCells={step.row >= 0 ? run.input.mat[step.row].map((_, col) => ({ row: step.row, col })) : []} />
    {step.shifted && <MatrixGrid label="Shifted row" matrix={[step.shifted]} tone="accent" showRowLabels={false} />}
    <output aria-label="Row status">{step.message}</output>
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

export default function MatrixSimilarity() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Rotating a row by k positions returns it to the start exactly when the values repeat with that period. Even rows move right and odd rows move left, so the matrix is similar only when every row matches its own rotation.</p>
    <p>Only k modulo the row length matters, since a full turn changes nothing.</p>
  </>} />
}
