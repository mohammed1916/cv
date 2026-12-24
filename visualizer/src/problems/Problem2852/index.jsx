import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import RemotenessGridView from './RemotenessGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid as a JSON list of rows; -1 is blocked, other cells hold 0 to 9',
  url: 'https://leetcode.com/problems/sum-of-remoteness-of-all-cells/',
  complexity: 'O(R * C) time and space for an R x C grid: one flood fill labels every component once. The visualization caps the grid at 6 x 6.',
  question: "For each grid cell, compute the sum of the sizes of the other connected groups that are not reachable from it, called remoteness.",
  approaches: [
    { name: "Flood fill components then sum sizes", intuition: "Label each connected component of open cells; a cell's remoteness is the total open cells outside its component.", time: "O(R C)", space: "O(R C)" },
    { name: "Repeated search from each cell", intuition: "Run a search from each cell and count the cells it cannot reach.", time: "O((R C)^2)", space: "O(R C)" },
  ],
  examples: [
    { label: 'Two islands', input: '[[1, -1], [-1, 3]]' },
    { label: 'One pocket', input: '[[4, 0, -1], [2, 7, -1], [-1, -1, 5]]' },
    { label: "Single cell", input: "[[5]]" },
    { label: "All blocked", input: "[[-1,-1],[-1,-1]]" },
    { label: "Equal values", input: "[[3,3,3],[3,3,3],[3,3,3]]" },
    { label: "Long run: 6 by 6 seeded grid", input: "[[0,4,9,8,8,-1],[6,5,9,7,1,0],[3,4,9,8,7,-1],[9,5,9,7,0,9],[6,4,9,6,4,-1],[1,5,9,5,8,9]]" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <RemotenessGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2852Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ run, step }) => <>
      <p>Cells reachable from each other have identical remoteness, so one flood fill per component is enough. Each component adds its cell count times the value of everything outside it.</p>
      <p>{run ? `Sum of remoteness: ${run.result}.` : ''}</p>
    </>} />
}
