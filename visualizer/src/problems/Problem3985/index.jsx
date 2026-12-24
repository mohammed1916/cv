import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No palindrome has been found yet.' },
    { id: 'center', label: 'Center', description: 'Choose the next center, one or two positions wide.' },
    { id: 'match', label: 'Palindrome', description: 'The ends match, so this subarray is a palindrome.' },
    { id: 'done', label: 'Complete', description: 'Report the largest sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://leetcode.com/problems/palindromic-subarray-sum/',
  complexity: 'O(n²) time with prefix sums and O(n) space in this version. The visualization caps input at 12 numbers.',
  question: "Find the largest sum among all palindromic subarrays.",
  approaches: [
    { name: "Expand around centres", intuition: "Grow each palindrome outward from its centre and keep the largest sum, using prefix sums.", time: "O(n^2)", space: "O(n)" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'Pair', input: '{"nums":[10,10]}' },
    { label: 'Long', input: '{"nums":[7,1,2,1,7,3,4,3,4]}' },
    { label: "Single value", input: '{"nums":[5]}' },
    { label: "Equal values", input: '{"nums":[8,8,8]}' },
    { label: "Largest value at the limit", input: '{"nums":[1000000000,1,1000000000]}' },
    { label: "Long run: 12 numbers", input: '{"nums":[780464395,733071084,381999034,178085049,252114576,249612827,26299560,509588322,737584764,514044342,893434150,714062072]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.l}
      roleAt={i => (step.r >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
    <output aria-label="Best sum">{`Best so far: ${step.best ?? '(none)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PalindromicSubarraySum() {
  return <>
  <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every palindrome has a center, and it stays a palindrome while its outer ends keep matching.</p>
    <p>Walking outward from each center visits every palindromic subarray, and prefix sums give each one's sum directly.</p>
  </>} />
  </>
}
