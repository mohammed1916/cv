import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  question: "Find the nearest node to the right of a given node on the same level of a binary tree.",
  approaches: [
    { name: "Level-order search", intuition: "Walk the tree level by level and return the node after the target in its level.", time: "O(n)", space: "O(n)" },
  ],
  number: '1602',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with tree (level-order array, null for missing children) and u (a value in the tree)',
  url: 'https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/',
}

const renderVisualStep = ({ run, step }) => <View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1602Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderVisualStep} edgeCases={edgeCases}
    renderReasoning={() => <>
      <p>Level order lists each level from left to right, so the node after u in its level is the one to its right.</p>
      <p>Once u is found, the search ends: the answer is the next entry of that level, or null for the rightmost node.</p>
    </>}
  />
}
