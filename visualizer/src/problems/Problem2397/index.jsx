import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best count to zero.' },
    { id: 'choice', label: 'Column choice', description: 'Count the rows covered by this choice of columns.' },
    { id: 'done', label: 'Complete', description: 'Report the largest count over all choices.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Binary matrix and number of columns to choose (JSON object with matrix and num_select)',
  url: 'https://leetcode.com/problems/maximum-rows-covered-by-columns/',
  complexity: 'O(2^n * m) time for an m by n matrix. The visualization caps the matrix at 6 by 6.',
  question: "Choose a set of columns, with at most numSelect of them, to cover as many rows as possible.",
  approaches: [
    { name: "Try every column subset", intuition: "Enumerate column subsets of the allowed size and count the covered rows for each.", time: "O(2^n * m)", space: "O(m)" },
  ],
  examples: [
    { label: 'Official', input: '{"matrix":[[0,0,0],[1,0,1],[0,1,1],[0,0,1]],"num_select":2}' },
    { label: 'Single column', input: '{"matrix":[[1],[0]],"num_select":1}' },
    { label: 'Single zero', input: '{"matrix":[[0]],"num_select":1}' },
    { label: 'Full ones row', input: '{"matrix":[[1,1,1]],"num_select":3}' },
    { label: 'Largest 6 by 6', input: '{"matrix":[[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0]],"num_select":6}' },
    { label: 'Long run: 6 by 6 matrix', input: '{"matrix":[[0,1,0,0,0,0],[0,1,0,0,1,1],[0,0,1,1,0,1],[1,1,0,1,0,1],[1,0,0,1,1,1],[1,0,0,1,1,1]],"num_select":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const chosen = []
    for (let c = 0; c < run.matrix[0].length; c++) {
      if ((step.mask >> c) & 1) for (let r = 0; r < run.matrix.length; r++) chosen.push({ row: r, col: c })
    }
    return <>
      <MatrixGrid matrix={run.matrix} label="Matrix (highlighted columns are chosen)" highlightedCells={chosen} />
      <output aria-label="Status">{step.message}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxRowsCovered() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A row is covered when every column holding a 1 in that row is chosen. A row of zeros is covered by any choice.</p>
    <p>There are few enough column choices to try them all, using a bitmask for each choice, and keep the best count.</p>
  </>} />
}
