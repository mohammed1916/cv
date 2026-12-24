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
  number: '1743',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of adjacent pairs [a, b] that form one chain of distinct values',
  url: 'https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/',
  question: "Rebuild an original array from a list of adjacent pairs.",
  approaches: [
    { name: "Walk the neighbour graph", intuition: "Start from an endpoint, then walk from neighbour to neighbour.", time: "O(n)", space: "O(n)" },
  ],
}

export default function Problem1743Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Every interior value appears in two pairs, and the two ends appear in one pair each.</p>
      <p>Starting at an end and always leaving by the neighbour not just visited rebuilds the array.</p>
    </>}
  />
}
