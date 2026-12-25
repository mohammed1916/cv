import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'first', label: 'First', description: 'The first subarray starts at position 0.' },
    { id: 'pick', label: 'Pick', description: 'Start another subarray at one of the two smallest later values.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of 3 to 12 integers from 1 to 50 (JSON)',
  url: 'https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/',
  complexity: 'O(n log n) with the sort. The visualization caps input at 12 values.',
  question: "Split an array into three subarrays with the least total cost, where cost is the first value of each part.",
  approaches: [
    { name: "Fix first value then two smallest", intuition: "The first subarray starts at index 0, so add the two smallest values of the rest.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four mixed values', input: '[5,9,3,14]' },
    { label: 'Repeated pairs', input: '[20,6,20,6,6]' },
    { label: "Equal values", input: '[7,7,7]' },
    { label: "Boundary values", input: '[1,50,1]' },
    { label: "Long run: 12 values", input: '[15,50,34,27,27,2,36,1,43,13,9,49]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.length} valueAt={i => run.input[i]}
      roleAt={i => (step.picked.includes(i) ? 'subarray start' : '')} />
    <output aria-label="Total cost so far">{`Total cost so far: ${step.total}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MinimumCostSplit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each subarray pays only its first value, and the first subarray must start at position 0.</p>
    <p>The other two subarrays should start at the two smallest values after position 0, placed in order.</p>
  </>} />
}
