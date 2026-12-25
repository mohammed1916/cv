import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best total to zero before scanning.' },
    { id: 'patch', label: 'Patch', description: 'Collect every water cell connected to a start cell.' },
    { id: 'done', label: 'Complete', description: 'Report the richest patch.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a grid of fish counts (0 is land)',
  url: 'https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/',
  complexity: 'O(mn) time and space for the flood fill. The visualization caps the grid at 7 by 7.',
  question: "Given a grid of fish counts, find the largest total of fish that can be collected from one connected water region.",
  approaches: [
    { name: "Flood fill from each cell", intuition: "Visit connected water cells from each unseen cell and keep the largest total.", time: "O(mn)", space: "O(mn)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[0,2,1,0],[4,0,0,3],[1,0,0,4],[0,3,2,0]]}' },
    { label: 'Diagonal', input: '{"grid":[[5,0],[0,7]]}' },
    { label: 'Single cell of land', input: '{"grid":[[0]]}' },
    { label: 'Single nonzero cell', input: '{"grid":[[9]]}' },
    { label: 'Largest grid: 7 by 7 ones', input: '{"grid":[[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1]]}' },
    { label: 'Long run: 7 by 7 fixed sequence', input: '{"grid":[[1,5,2,10,6,6,0],[0,0,7,4,9,8,4],[3,5,7,9,1,10,2],[7,4,2,8,5,6,6],[10,10,1,2,8,8,10],[9,4,7,8,0,10,8],[1,10,7,2,3,1,2]]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <MatrixGrid label="Fish grid" matrix={run.input.grid} highlightedCells={step.members} />
    <output aria-label="Patch total">{`Patch total: ${step.total}, best: ${step.best}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxFish() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Two water cells belong to the same patch when a chain of side-adjacent water cells joins them. A fisher who starts anywhere in a patch can collect all of its fish.</p>
    <p>The answer is the largest total over all patches, or zero when there is no water.</p>
  </>} />
}
