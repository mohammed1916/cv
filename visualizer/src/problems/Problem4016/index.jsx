import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SquarePairView from './SquarePairView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: "start", label: "Start", description: "Begin with the largest side." },
    { id: "side", label: "Side", description: "List the squares of this side." },
    { id: "pair", label: "Pair", description: "Test two squares for overlap." },
    { id: "found", label: "Found", description: "Two disjoint squares fit." },
    { id: "done", label: "Result", description: "No side works, so the area is 0." },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with grid, a list of rows of 0 and 1, e.g. {\"grid\":[[1,1],[1,1]]}",
  url: "https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/",
  complexity: "O(s * m^2 * s^2) time for the all-one squares of side s in an m by m grid; the visualization caps the grid at 6 by 6.",
  question: "Count the square blocks of ones in a grid across all side lengths.",
  approaches: [
    { name: "Enumerate squares per side", intuition: "For each side length, list the squares and test pairs for overlap.", time: "O(s x m^2 x s^2)", space: "O(m^2)" },
  ],
  examples: [
    { label: "Corner squares", input: "{\"grid\":[[1,1,0,1],[1,1,0,1],[0,0,1,1],[1,1,1,1]]}" },
    { label: "Scattered ones", input: "{\"grid\":[[1,0,1],[0,1,0],[1,0,1]]}" },
    { label: "Single cell", input: '{"grid":[[1]]}' },
    { label: "All zeros", input: '{"grid":[[0,0],[0,0]]}' },
    { label: "All ones", input: '{"grid":[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]]}' },
    { label: "Long run: 6 by 6 grid", input: '{"grid":[[1,1,1,0,1,0],[1,1,1,0,1,1],[1,0,0,1,0,1],[1,0,0,1,0,1],[0,1,0,1,1,1],[0,1,1,1,1,0]]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SquarePairView run={run} step={step} />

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

export default function Problem4016() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step ? step.message : 'Press Play to start the trace.'}</p>} />
}
