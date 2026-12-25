import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no recorded starts.' },
    { id: 'scan', label: 'Scan ends', description: 'Record the start at this index, then check the two partner values.' },
    { id: 'done', label: 'Complete', description: 'Report the best good subarray sum, or 0.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums (2 to 12 integers from -10 to 10) and k (1 to 10)',
  url: 'https://leetcode.com/problems/maximum-good-subarray-sum/',
  complexity: 'O(n) time with a map keyed by value. The visualization caps nums at 12 entries.',
  question: "Find the maximum sum of a subarray whose first and last values differ by k.",
  approaches: [
    { name: "Prefix sums with best start per value", intuition: "Keep the smallest prefix sum seen for each value and use it when a later value differs by k.", time: "O(n)", space: "O(n)" },
    { name: "Brute force subarrays", intuition: "Check every subarray directly.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six values with negatives', input: '{"nums":[-3,4,1,-8,6,2],"k":3}' },
    { label: 'Extremes at ten and minus ten', input: '{"nums":[10,-10,0,5],"k":1}' },
    { label: 'Two values', input: '{"nums":[5,-5],"k":1}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4],"k":2}' },
    { label: 'Extreme values, k = 10', input: '{"nums":[10,-10,10,-10,10,-10,10,-10,10,-10,10,-10],"k":10}' },
    { label: 'Long run: 12 items', input: '{"nums":[8,2,-5,-2,8,7,2,9,0,-2,-5,4],"k":3}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => run.input.nums[index] - run.input.k === run.input.nums[step.index] || run.input.nums[index] + run.input.k === run.input.nums[step.index] ? 'partner' : ''} />
    <output aria-label="Candidate">{`Candidate ${step.candidate ?? '(none)'}, best ${step.best ?? '(none)'}`}</output>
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

export default function MaximumGoodSubarraySum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A good subarray ends at j and starts at a value that is k below or above nums[j], so only the lowest prefix sum per value is needed.</p>
    <p>The prefix sum of a subarray is the end prefix minus the start prefix, so the lowest start gives the largest sum.</p>
  </>} />
}
