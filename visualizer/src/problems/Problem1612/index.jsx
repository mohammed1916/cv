import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  question: "Decide whether two expression trees with only addition are equivalent.",
  approaches: [
    { name: "Count leaf letters", intuition: "Two additive trees are equivalent when every letter appears the same number of times.", time: "O(n)", space: "O(1)" },
  ],
  number: '1612',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with root1 and root2: level-order arrays of "+" and lowercase letters, null for missing children',
  url: 'https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/',
}

const renderVisualStep = ({ run, step }) => <View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1612Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderVisualStep} edgeCases={edgeCases}
    renderReasoning={() => <>
      <p>Addition is order-independent, so the shape of the tree does not matter. Only how many times each letter appears.</p>
      <p>The tally adds one for every letter in the first tree and takes one away for every letter in the second. Equivalent trees net to zero everywhere.</p>
    </>}
  />
}
