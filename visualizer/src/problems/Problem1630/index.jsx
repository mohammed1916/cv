import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1630',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with nums and the query arrays l and r (inclusive indices)',
  url: 'https://leetcode.com/problems/arithmetic-subarrays/',
  question: 'For several ranges of an array, decide whether the values in each range can be rearranged into an arithmetic sequence.',
  intuition: 'Sort a copy of each range, then check that every neighbouring gap equals the first gap.',
  approaches: [
    { name: 'Sort each range', intuition: 'Copy each range, sort it, and check that all neighbouring gaps are equal.', time: 'O(m * k log k)', space: 'O(k)' },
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

export default function Problem1630Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>A sequence can be rearranged into an arithmetic sequence exactly when, once sorted, all neighbouring gaps are equal.</p>
      <p>The original array is never reordered: each query sorts only its own copy of the slice.</p>
      <p><strong>Edge notes:</strong> any two values always fit, a constant slice has equal gaps of zero, and negative values follow the same gap check.</p>
    </>}
  />
}
