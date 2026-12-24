import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, complexity } from './algorithm.js'
import { edgeExamples } from './learningSteps'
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
  number: '1708',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples: edgeExamples.map(({ label, input }) => ({ label, input })),
  complexity,
  inputLabel: 'Object with nums (distinct integers) and k (window length)',
  url: 'https://leetcode.com/problems/largest-subarray-length-k/',
  question: "Find the lexicographically largest subarray of a fixed length k.",
  approaches: [
    { name: "Largest start wins", intuition: "The best window starts at the largest value that still leaves room for k elements.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1708Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Two subarrays of the same length are compared at their first difference. Because the values are distinct, the first element decides.</p>
      <p>So the largest subarray starts at the largest value among the positions that leave room for k elements.</p>
    </>}
  />
}
