import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1636',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of integers',
  url: 'https://leetcode.com/problems/sort-array-by-increasing-frequency/',
  question: "Sort an array so values with lower frequency come first, and ties go to the larger value first.",
  intuition: 'Count each value once, then sort the distinct values by count and then by larger value first. Writing each value out as a block gives the answer.',
  approaches: [
    { name: "Count then sort", intuition: "Count each value, then sort with a comparator on frequency and value.", time: "O(n log n)", space: "O(n)" },
  ],
}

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

export default function Problem1636Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Frequency is the first sort key, so every value stays together in one block.</p>
      <p>Within a block of equal frequency, the larger value goes first.</p>
      <p><strong>Edge notes:</strong> a single value is its own block, equal frequencies fall back to the value order, and negative values sort by the same rule.</p>
    </>}
  />
}
