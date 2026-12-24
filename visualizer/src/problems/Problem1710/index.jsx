import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

// The trace and the edge-case panel both draw with the same view.
const renderVisual = ({ run, step }) => <View run={run} step={step} />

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

const definition = {
  number: '1710',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with boxTypes ([count, units per box] pairs) and truckSize',
  url: 'https://leetcode.com/problems/maximum-units-on-a-truck/',
  question: "Load boxes with a unit count each onto a truck with a box capacity, maximising the total units.",
  intuition: 'Every slot holds one box, so fill the slots with the boxes that carry the most units per box.',
  approaches: [
    { name: "Greedy by units per box", intuition: "Sort box types by units per box and take as many of the best as fit.", time: "O(n log n)", space: "O(n)" },
  ],
}

export default function Problem1710Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Each slot on the truck is worth the units of the box it holds, so fill the slots with the densest boxes first.</p>
      <p>A type with fewer boxes than the room left is taken whole; the last type fills the remaining slots.</p>
    </>}
  />
}
