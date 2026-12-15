import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read the grid of grass, fire and walls.' },
    { id: 'fire', label: 'Fire', description: 'Breadth-first search gives the minute each cell burns.' },
    { id: 'search', label: 'Search', description: 'Binary search over the waiting time.' },
    { id: 'done', label: 'Result', description: 'The largest safe wait, -1, or 1000000000.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (0 grass, 1 fire, 2 wall)',
  url: 'https://leetcode.com/problems/escape-the-spreading-fire/',
  complexity: 'O(m * n * log(m * n)) time: each binary-search check is one breadth-first walk. The visualization caps the grid at 6 by 6.',
  question: "Find the largest number of minutes you can wait before starting so that you still escape a grid that is spreading fire.",
  approaches: [
    { name: "Fire times, then search with binary search on the wait", intuition: "Compute when each cell catches fire, then binary search the wait time and run a breadth-first search for the escape.", time: "O(m * n * log(m * n))", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Example', input: '{"grid":[[0,0,0,0,0],[0,2,1,0,0],[0,0,2,0,0],[0,0,0,0,0]]}' },
    { label: 'Blocked', input: '{"grid":[[0,0,0,0],[0,1,2,0],[0,2,0,0]]}' },
    { label: 'Safe forever', input: '{"grid":[[0,0,0],[2,2,0],[1,2,0]]}' },
    { label: 'Smallest grid, no fire', input: '{"grid":[[0,0],[0,0]]}' },
    { label: 'Fire blocks the top route', input: '{"grid":[[0,1],[0,0]]}' },
    { label: 'Largest grid, 6 by 6', input: '{"grid":[[0,0,0,0,0,0],[0,1,0,0,0,0],[0,0,1,0,0,0],[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,0,0,0,0]]}' },
    { label: 'Long run: 6 by 6 random', input: '{"grid":[[0,1,2,0,0,0],[0,0,1,0,2,0],[1,0,0,0,1,2],[1,1,1,2,2,2],[0,1,1,2,0,0],[2,0,2,2,2,0]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid label="Grid" matrix={run.input.grid} activeCell={step.at && step.at[0] >= 0 ? { row: step.at[0], col: step.at[1] } : null} />
    {step.lo >= 0 && step.hi >= 0 && <AnswerRangeBar title="Safe wait search" min={0} max={run.input.grid.length * run.input.grid[0].length} low={step.lo} high={step.hi} probe={step.t >= 0 ? step.t : null} verdict={step.verdict ?? null} />}
    <output aria-label="Wait search">{step.t >= 0 ? `Testing wait ${step.t}; range [${step.lo}, ${step.hi}]` : step.lo >= 0 && step.hi >= 0 && step.phase === 'search' ? `Range [${step.lo}, ${step.hi}]` : 'Fire spreads from every fire cell.'}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EscapeSpreadingFire() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each cell gets the minute the fire reaches it. The person must enter a cell strictly before the fire, except the safehouse, where arriving in the same minute is safe.</p>
    <p>If waiting t minutes works, waiting less also works, so the largest working wait is found by binary search.</p>
  </>} />
}
