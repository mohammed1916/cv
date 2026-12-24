import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Seed the deque with the empty top-left cell.' },
    { id: 'pop', label: 'Pop front', description: 'Take the cell with the fewest obstacles removed so far.' },
    { id: 'relax', label: 'Relax', description: 'Step to a neighbour: an empty cell goes to the front, an obstacle to the back.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest obstacles removed on the way to the corner.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Grid (JSON rows of 0 empty and 1 obstacle)',
  url: 'https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/',
  complexity: 'O(m n) time: each step costs 0 or 1, so a deque gives 0-1 BFS. Visualization limited to 6 by 6.',
  question: "On a grid of open and blocked cells, find the fewest blocked cells you must remove to walk from the top left to the bottom right.",
  approaches: [
    { name: "0-1 BFS with a deque", intuition: "Each step costs 0 or 1, so push zero-cost moves to the front of a deque and one-cost moves to the back.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'remove 2', input: '[[0,1,1],[1,1,0],[1,1,0]]' },
    { label: 'remove 0', input: '[[0,1,0,0,0],[0,1,0,1,0],[0,0,0,1,0]]' },
    { label: 'Single empty cell', input: '[[0]]' },
    { label: 'Obstacles force a detour', input: '[[0,1,0],[1,1,0],[0,0,0]]' },
    { label: 'Largest grid, 6 by 6', input: '[[0,0,0,0,0,0],[0,1,1,1,0,0],[0,0,0,1,0,0],[1,1,0,1,0,1],[0,0,0,0,0,0],[0,1,1,0,1,0]]' },
    { label: 'Long run: 6 by 6 random', input: '[[0,0,1,1,0,0],[0,1,0,1,0,1],[1,0,0,1,1,0],[0,0,0,0,0,0],[1,1,0,1,0,1],[0,0,1,1,1,0]]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Grid cells (row-major; 1 is an obstacle)" length={run.input.length * run.input[0].length} valueAt={i => run.input[Math.floor(i / run.input[0].length)][i % run.input[0].length]} active={step.cell ? step.cell[0] * run.input[0].length + step.cell[1] : -1} />
    <DistanceMatrixView label="Fewest obstacles removed so far to each cell" matrix={step.matrix} activeCell={step.cell ? { row: step.cell[0], col: step.cell[1] } : null} queueLabel="Deque (front to back)" queue={step.queue} />
    <output aria-label="Answer">{step.phase === 'done' ? `Obstacles to remove: ${run.result}` : 'Searching...'}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinObstacleRemoval() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Removing an obstacle and walking through empty cells are not the same cost, so BFS by steps is wrong. The deque keeps cells in order of obstacles removed: empty steps go to the front, obstacle steps to the back.</p>
  </>} />
}
