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
  number: '1726',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of distinct positive integers',
  url: 'https://leetcode.com/problems/tuple-with-same-product/',
  question: "Count the tuples of four distinct values where a times b equals c times d.",
  approaches: [
    { name: "Count products in a map", intuition: "Count pairs by product, then add the ordered combinations for each product with several pairs.", time: "O(n^2)", space: "O(n^2)" },
  ],
}

export default function Problem1726Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>a × b = c × d with all four distinct means the two pairs share a product. Each such pair of pairs gives 8 orders.</p>
      <p>Counting pairs by product turns the problem into a count of pairs per product, then c choose 2 for each product.</p>
    </>}
  />
}
