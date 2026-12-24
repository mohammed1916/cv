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
  number: '1732',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of altitude gains',
  url: 'https://leetcode.com/problems/find-the-highest-altitude/',
  question: "Find the highest altitude reached while walking a route of altitude changes.",
  intuition: 'Add each change to a running altitude and keep the largest value reached, starting from the initial 0.',
  approaches: [
    { name: "Running prefix sum", intuition: "Add each change to a running altitude and keep the maximum.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1732Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The altitude at any point is the running sum of the gains so far.</p>
      <p>The answer is the largest running sum, and the starting altitude 0 is included.</p>
    </>}
  />
}
