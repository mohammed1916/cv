import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Diagonal', description: 'The first child collects the main diagonal.' },
    { id: 'improve', label: 'Better pair', description: 'This pair of paths collects more fruit than any earlier pair.' },
    { id: 'done', label: 'Complete', description: 'Report the largest total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Fruit grid (JSON object with a square fruits grid of 0 to 99, 2 to 5 on a side)',
  url: 'https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/',
  complexity: 'O(3^n * 3^n * n^2) time by enumerating paths; the visualization caps the grid at 5 by 5.',
  question: "Collect the most fruit with three children moving across a grid, starting from three corners.",
  approaches: [
    { name: "Path enumeration", intuition: "Enumerate the paths of each child and combine them, keeping the largest total without double counting.", time: "O(3^n * 3^n * n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Official', input: '{"fruits":[[1,2,3,4],[5,6,8,7],[9,10,11,12],[13,14,15,16]]}' },
    { label: 'Two by two', input: '{"fruits":[[1,2],[3,4]]}' },
    { label: 'All zero counts', input: '{"fruits":[[0,0],[0,0]]}' },
    { label: 'Equal counts', input: '{"fruits":[[7,7,7],[7,7,7],[7,7,7]]}' },
    { label: 'Largest counts on a full grid', input: '{"fruits":[[0,99,0,99,0],[99,0,99,0,99],[0,99,0,99,0],[99,0,99,0,99],[0,99,0,99,0]]}' },
    { label: 'Long run: 5 by 5 grid', input: '{"fruits":[[44,45,78,5,38],[66,69,1,48,70],[54,57,97,4,45],[6,21,20,88,35],[29,91,25,56,16]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid matrix={run.fruits} label="Fruit (highlighted cells are collected)" highlightedCells={step.cells.map(([row, col]) => ({ row, col }))} />
    <output aria-label="Status">{step.message}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxFruitsCollected() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The first child moves diagonally, so its path is fixed. The other two children each choose among a few paths, and every cell they visit is counted once.</p>
    <p>The search keeps the largest total over all pairs of paths, using the union of the cells on all three paths.</p>
  </>} />
}
