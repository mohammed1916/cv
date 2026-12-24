import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GridTurnsView from './GridTurnsView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Put the top-left cell in the queue.' },
    { id: 'pop', label: 'Pop', description: 'Take the cheapest state.' },
    { id: 'stale', label: 'Stale', description: 'A cheaper route already exists.' },
    { id: 'limit', label: 'Turn limit', description: 'This turn would exceed k.' },
    { id: 'relax', label: 'Relax', description: 'A neighbour gets a cheaper cost.' },
    { id: 'keep', label: 'Keep', description: 'The stored cost is already cheaper.' },
    { id: 'goal', label: 'Goal', description: 'The bottom-right cell is popped.' },
    { id: 'done', label: 'Result', description: 'Report the minimum cost or -1.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with grid and k, e.g. {"grid":[[1,3],[2,4]],"k":1}',
  url: 'https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/',
  complexity: 'O(R * C * k log(R * C * k)) time with a priority queue over states; O(R * C * k) space. The visualization caps the grid at 6 by 6 with values up to 9.',
  question: "Find the cheapest path across a grid that uses at most k turns.",
  approaches: [
    { name: "Dijkstra over direction and turn states", intuition: "Run a cheapest-first search whose states remember the direction and the turns spent.", time: "O(R x C x k log(R x C x k))", space: "O(R x C x k)" },
  ],
  examples: [
    { label: 'Zig-zag', input: '{"grid":[[1,3,1],[1,5,1],[4,2,1]],"k":2}' },
    { label: 'One turn', input: '{"grid":[[1,2,3],[4,5,6]],"k":1}' },
    { label: "One cell", input: "{\"grid\":[[5]],\"k\":0}" },
    { label: "Equal values", input: "{\"grid\":[[2,2],[2,2]],\"k\":1}" },
    { label: "Largest grid and values", input: "{\"grid\":[[9,0,9,0,9,0],[0,9,0,9,0,9],[9,0,9,0,9,0],[0,9,0,9,0,9],[9,0,9,0,9,0],[0,9,0,9,0,9]],\"k\":5}" },
    { label: "Long run: six by six grid", input: "{\"grid\":[[0,0,0,4,3,4],[5,3,7,2,3,3],[7,5,9,3,8,1],[2,9,0,8,3,0],[6,3,4,4,0,6],[0,6,0,2,9,4]],\"k\":3}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <GridTurnsView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostPathWithKTurns() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
