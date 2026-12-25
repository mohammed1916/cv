import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1926',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with maze (rows of . empty and + wall) and entrance [row, col]',
  url: 'https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/',
  complexity: 'O(m·n) time and space: each empty cell is queued at most once.',
  question: "Find the fewest steps from an entrance cell to the nearest empty border cell in a maze.",
  approaches: [
    { name: "Breadth-first search", intuition: "Expand outward from the entrance one step at a time; the first border cell reached is the nearest exit.", time: "O(m n)", space: "O(m n)" },
  ],
  examples: [
    { label: 'Exit one step away', input: '{"maze":["+.+","...","+.+"],"entrance":[1,1]}' },
    { label: 'Walled in', input: '{"maze":["+++","+.+","+++"],"entrance":[1,1]}' },
    { label: 'Single open cell', input: '{"maze":["."],"entrance":[0,0]}' },
    { label: 'Corridor of open cells', input: '{"maze":["....."],"entrance":[0,2]}' },
    { label: 'Long run: 8 by 8 generated maze', input: '{"maze":["....+...","...+...+","+...+...","+...+...",".+++..++","..+.....","+.......","..+....."],"entrance":[0,0]}' },
  ],
}

const renderVisual = ({ run, step }) => {
  const { maze, entrance } = run.input
  const grid = {
    rows: maze.length, cols: maze[0].length,
    blocked: (r, c) => maze[r][c] === '+',
    text: (r, c) => (maze[r][c] === '+' ? '#' : step.dist[r][c] >= 0 ? String(step.dist[r][c]) : ''),
  }
  return <>
    <GraphTraversalView title="Breadth-first search from the entrance" grid={grid}
      current={step.current} neighbour={step.neighbour} visited={step.reached} frontier={step.frontier} done={[]}
      frontierKind="queue" frontierTitle="Queue (front first)" legend={{ done: 'finished' }} />
    <p>The entrance is at {entrance[0]}, {entrance[1]}. Numbers in cells are step counts from the entrance. Border cells that are reached are exits.</p>
    {step.result !== undefined && <output aria-label="Nearest exit">Nearest exit: {step.result}</output>}
  </>
}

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

export default function Problem1926Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>An exit is an empty cell on the first or last row or column; the entrance itself never counts. Starting from the entrance, cells are reached in rings of equal distance, so the first exit found is the closest one.</p>
      <p>A queue processes cells first in, first out, so distances never decrease. Each cell is queued at most once, which keeps the work proportional to the grid size.</p>
      <p>Depth-first search can find an exit at the end of a long winding path, so it does not give the fewest steps.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
