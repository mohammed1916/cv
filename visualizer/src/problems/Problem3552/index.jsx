import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the top-left cell with no portal letters used.' },
    { id: 'layer', label: 'Move layer', description: 'Expand every state reachable with the same number of moves.' },
    { id: 'teleport', label: 'Teleport', description: 'Step on an unused portal letter and jump to a matching cell for free.' },
    { id: 'done', label: 'Complete', description: 'Report the moves needed to reach the bottom-right cell.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with matrix (JSON array of strings)',
  url: 'https://leetcode.com/problems/grid-teleportation-traversal/',
  complexity: 'O(cells * 2^letters) states. The visualization caps the grid at 5 by 5 with at most 6 letters.',
  question: "Find the fewest moves through a grid that can teleport between cells with matching letters.",
  approaches: [
    { name: "Breadth-first search with teleports", intuition: "Search outward and jump between cells with matching letters once per letter.", time: "O(cells * 2^letters)", space: "O(cells * 2^letters)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"matrix":["A..",".A.","..."]}' },
    { label: 'Example 2', input: '{"matrix":[".#...",".#.#.",".#.#.","...#."]}' },
    { label: 'Single open cell', input: '{"matrix":["."]}' },
    { label: 'Equal portal letters', input: '{"matrix":[".AA"]}' },
    { label: 'Largest grid, six portals', input: '{"matrix":["A.B.C","D#.E.","F..A.",".#.B.","C...."]}' },
    { label: 'Long run: 5 by 5 with repeated portals', input: '{"matrix":["..A.B","A####",".AA.B","A##AB","#B#BB"]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Grid cells (row-major)" length={run.input.matrix.length * run.input.matrix[0].length}
    valueAt={i => run.input.matrix[Math.floor(i / run.input.matrix[0].length)][i % run.input.matrix[0].length]}
    active={step.at ?? -1} />
  <output aria-label="Moves">{step.moves < 0 ? 'Not reached' : `Moves so far: ${step.moves}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function GridTeleportationTraversal() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each letter teleports at most once along a route, so the search state holds the cell and the set of letters already used.</p>
  </>} />
}
