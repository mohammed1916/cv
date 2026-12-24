import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1700',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with students (0 circular, 1 square; the queue) and sandwiches (the stack, top first)',
  url: 'https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/',
  question: "Students queue for sandwiches; a student leaves when the front sandwich matches their preference, and the rest cannot eat. Count the students who cannot eat.",
  approaches: [
    { name: "Count preferences", intuition: "Count students wanting each type, then serve sandwiches while the front student matches the top sandwich.", time: "O(n)", space: "O(1)" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <View run={run} step={step} />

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

export default function Problem1700Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Students keep their order, so the queue's order never matters. Only how many want each type matters.</p>
      <p>Each served sandwich removes one student who wanted it. If the top type has no takers left, the rest are stuck.</p>
    </>}
  />
}
