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
  number: '1746',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  examples,
  complexity,
  inputLabel: 'JSON array of integers (exactly one element is squared)',
  url: 'https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/',
  question: "Replace one element with its square to maximise the sum of a subarray.",
  intuition: 'Track the best subarray sums with and without the operation used, one value at a time.',
  approaches: [
    { name: "DP with one squared element", intuition: "Track the best subarray sums with and without the operation used.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1746Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Two running values are kept per position: the best subarray ending here without the squared element, and with it.</p>
      <p>Squaring never lowers a value, so the best sum using the square is at least the plain best sum.</p>
    </>}
  />
}
