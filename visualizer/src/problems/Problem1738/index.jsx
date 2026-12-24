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
  number: '1738',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with matrix (rows of integers) and k (1-indexed rank)',
  url: 'https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/',
  question: "Find the k-th largest value of prefix XORs over a grid's rectangles.",
  intuition: 'Each cell holds the XOR of the rectangle from the top-left corner. Build every cell, collect the values, and sort to pick the k-th largest.',
  approaches: [
    { name: "Prefix XOR then sort", intuition: "Build the two-dimensional prefix XOR values, collect them, and sort to pick the k-th largest.", time: "O(mn log(mn))", space: "O(mn)" },
  ],
}

export default function Problem1738Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Each cell's value is the XOR of the rectangle from (0, 0). Inclusion and exclusion with XOR removes the overlap.</p>
      <p>After computing every prefix, sorting the values gives the kth largest directly.</p>
    </>}
  />
}
