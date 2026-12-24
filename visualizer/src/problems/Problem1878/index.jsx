import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Keep a short list of the largest distinct sums.' },
    { id: 'rhombus', label: 'Rhombus', description: 'Sum one rhombus border and update the top three.' },
    { id: 'done', label: 'Complete', description: 'Report the three largest distinct sums.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a grid of positive integers',
  url: 'https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/',
  complexity: 'O(mn * min(m, n)) time for all borders, with a constant-size top list. The visualization caps the grid at 6 by 6.',
  question: "Find the three largest distinct sums of the border of a rhombus, taken over all centres and radii in a grid.",
  approaches: [
    { name: "Diagonal prefix sums", intuition: "Precompute prefix sums along both diagonals so each rhombus border sum costs constant time, then keep the top three.", time: "O(m n min(m, n))", space: "O(m n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[3,4,5,1,3],[3,3,4,2,3],[20,1,0,3,4]]}' },
    { label: 'Single row', input: '{"grid":[[7,7,7]]}' },
  { label: 'Single cell', input: "{\"grid\":[[42]]}" },
  { label: 'Single column', input: "{\"grid\":[[4],[9],[1]]}" },
  { label: 'Equal values', input: "{\"grid\":[[5,5],[5,5]]}" },
  { label: 'Largest six by six', input: "{\"grid\":[[100,100,100,100,100,100],[100,100,100,100,100,100],[100,100,100,100,100,100],[100,100,100,100,100,100],[100,100,100,100,100,100],[100,100,100,100,100,100]]}" },
  { label: 'Long run: six by six', input: "{\"grid\":[[4,19,57,91,75,12],[47,92,81,5,45,23],[47,64,50,50,82,36],[74,8,64,14,24,1],[52,65,66,0,45,30],[59,25,63,18,77,58]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid label="Grid" matrix={run.input.grid} highlightedCells={step.cells.map(([row, col]) => ({ row, col }))} />
    <output aria-label="Top three sums">{`Top sums: ${step.top.join(', ') || '(none yet)'}${step.sum !== null ? `. This rhombus: ${step.sum}` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BiggestRhombusSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A rhombus is the border of a diamond around a center cell. Radius 0 is the center cell alone, and each larger radius adds one ring of four edges.</p>
    <p>Only distinct sums count, so the list keeps the three largest values seen so far.</p>
  </>} />
}
