import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin the search with the best length at zero.' },
    { id: 'extend', label: 'Walk', description: 'Walk from a cell holding 1 in one diagonal direction, memoizing each state.' },
    { id: 'done', label: 'Complete', description: 'Report the longest segment.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a grid of 0, 1, 2 rows (up to 7 by 7)',
  url: 'https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/',
  complexity: 'With memoization on (cell, direction, turn used, next value) the walk is polynomial in the grid size. The visualization caps the grid at 7 by 7.',
  question: "Find the longest V-shaped walk along diagonals of a grid that turns at most once and follows a value pattern.",
  approaches: [
    { name: "Memoized walk", intuition: "Memoize the walk on cell, direction, turn used and next expected value.", time: "polynomial in grid size", space: "O(m n 8)" },
  ],
  examples: [
    { label: 'Single 1', input: '{"grid":[[1]]}' },
    { label: 'Diagonal', input: '{"grid":[[1,0],[0,2]]}' },
    { label: 'Single cell', input: '{"grid":[[0]]}' },
    { label: 'Equal cells tie', input: '{"grid":[[2,2],[2,2]]}' },
    { label: 'Extreme pattern 7 by 7', input: '{"grid":[[2,0,2,0,2,0,2],[2,0,2,0,2,0,2],[2,0,2,0,2,0,2],[2,0,2,0,2,0,2],[2,0,2,0,2,0,2],[2,0,2,0,2,0,2],[2,0,2,0,2,0,2]]}' },
    { label: 'Long run: 7 by 7', input: '{"grid":[[1,2,1,1,2,2,1],[2,2,2,2,2,0,1],[0,2,1,0,2,0,2],[1,2,1,1,2,0,1],[0,1,0,2,1,1,0],[2,2,2,0,1,1,1],[2,0,1,1,2,1,0]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <>
      <MatrixGrid matrix={run.input.grid} label="Grid" activeCell={step.cell ? { row: step.cell[0], col: step.cell[1] } : null} />
      <output aria-label="Best">{`Best so far: ${step.best ?? 0}`}</output>
    </>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestVShaped() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A segment begins at a 1 and must read 2, 0, 2, 0 and so on along a diagonal.</p>
    <p>The walk remembers whether its one clockwise turn is still available, so each state is solved once.</p>
  </>} />
}
