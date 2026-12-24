import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'split', label: 'Groups', description: 'Split the numbers by remainder mod 3.' },
    { id: 'pick', label: 'Candidate', description: 'Test one candidate triple.' },
    { id: 'done', label: 'Complete', description: 'Report the largest valid sum, or 0.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/',
  complexity: 'O(n log n) time for sorting the groups. The visualization caps n at 20.',
  question: "Pick three numbers whose sum is divisible by three and is as large as possible.",
  approaches: [
    { name: "Group by remainder", intuition: "Only the top three of one remainder group or one from each group can form the best triple.", time: "O(n log n)", space: "O(n)" },
    { name: "Remainder dynamic programme", intuition: "Track the best sum for each remainder while scanning.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,2,3,1]}' },
    { label: 'Example 2', input: '{"nums":[2,1,5]}' },
    { label: "Three equal values", input: "{\"nums\":[3,3,3]}" },
    { label: "Descending run", input: "{\"nums\":[3,2,1]}" },
    { label: "Alternating extremes at length 20", input: "{\"nums\":[1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1]}" },
    { label: "Long run: 20 values", input: "{\"nums\":[100,665,911,29,459,195,172,375,230,539,519,667,969,40,980,853,641,211,623,543]}" },
  ],
}

const renderVisualStep = ({ run }) => (
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1}
      roleAt={i => `remainder ${run.input.nums[i] % 3}`} />
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumSumThreeDivisibleByThree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A triple sums to a multiple of 3 only when its remainders are all equal or are 0, 1 and 2, so only those candidates need checking.</p>
  </>} />
}
