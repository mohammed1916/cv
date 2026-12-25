import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The first subarray always costs nums[0].' },
    { id: 'scan', label: 'Scan starts', description: 'Try each position as the second start and pick the cheapest window values.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: nums (1-20 each), k and dist',
  url: 'https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/',
  complexity: 'O(n * dist * log dist) time for this scan. A sliding window with two heaps is faster. The visualization caps input at 12 numbers.',
  question: "Split an array into subarrays with minimum total cost, where subarrays must start within a distance window.",
  approaches: [
    { name: "Window scan with sorted sums", intuition: "For each start, sort the window of candidate values and add the smallest k - 2.", time: "O(n\u00b7d log d)", space: "O(d)" },
    { name: "Two heaps sliding window", intuition: "Keep the smallest values of a sliding window in two heaps to update the sum in logarithmic time.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Seven values, k three, distance four', input: '{"nums":[6,1,9,4,4,8,2],"k":3,"dist":4}' },
    { label: 'Adjacent', input: '{"nums":[5,1,9,1],"k":3,"dist":1}' },
    { label: "Smallest window", input: '{"nums":[1,1,1],"k":3,"dist":1}' },
    { label: "Equal values, exact distance", input: '{"nums":[2,2,2,2],"k":4,"dist":2}' },
    { label: "Largest values", input: '{"nums":[20,20,20,20,20],"k":5,"dist":3}' },
    { label: "Long run: 12 numbers", input: '{"nums":[9,20,14,15,6,5,9,10,18,19,13,12],"k":6,"dist":4}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.s ?? -1}
      roleAt={i => (step.window.length && i >= step.window[0] && i <= step.window[1] ? 'window' : '')} />
    <output aria-label="Best total">{`Best total so far: ${step.best === null ? '-' : step.best}`}</output>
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

export default function SubarrayMinimumCost() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The chosen starts must all fall within dist of the second start, so each candidate start owns a window of positions, and the cheapest values in that window are taken.</p>
  </>} />
}
