import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1778View from './Problem1778View'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The robot stands on the start cell and knows nothing else.' },
    { id: 'probe', label: 'Probe', description: 'Ask about one neighbour: blocked, seen before, or new.' },
    { id: 'enter', label: 'Step in', description: 'Move into a new open cell.' },
    { id: 'target', label: 'Target', description: 'The robot reports that it stands on the target.' },
    { id: 'back', label: 'Step back', description: 'Return to the previous cell to try the other directions.' },
    { id: 'bfs', label: 'Search', description: 'Breadth first search over the learned cells.' },
    { id: 'pop', label: 'Pop', description: 'Take the oldest cell from the queue.' },
    { id: 'relax', label: 'Reach', description: 'A neighbour with no distance yet gets one more step than its parent.' },
    { id: 'skip', label: 'Keep', description: 'A neighbour already has a distance, so it stays as it is.' },
    { id: 'done', label: 'Result', description: 'Report the step count to the target, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid: rows of -1 (robot), 0 (blocked), 1 (open) and 2 (target)',
  url: 'https://leetcode.com/problems/shortest-path-in-a-hidden-grid/',
  complexity: 'O(m x n) time and space for the grid. Each reachable cell is entered once and probed in four directions. The visualization caps the grid at 6 by 6.',
  question: 'A robot in a hidden grid can only ask whether a neighbour is open, step, and check whether it is on the target. Find its shortest route to the target, or report -1.',
  approaches: [
    { name: 'Explore, then breadth first search', intuition: 'Walk the whole reachable area depth first to learn it, then count steps over the learned cells.', time: 'O(m x n)', space: 'O(m x n)' },
  ],
  examples: [
    { label: 'Detour around a wall', input: '{"grid":[[-1,1,0],[1,0,1],[1,1,2]]}' },
    { label: 'Straight corridor', input: '{"grid":[[-1,1,2]]}' },
    { label: 'Target sealed off', input: '{"grid":[[2,0,-1],[0,1,1]]}' },
    { label: 'Winding route', input: '{"grid":[[-1,1,1,0],[0,0,1,0],[1,1,1,2],[0,0,0,1]]}' },
  ],
}

export default function Problem1778Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1778View run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The robot never sees the whole grid. It explores by probing and stepping, remembers every cell it visits, and then finds the fewest steps over those remembered cells.</p>
  </>} />
}
