import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Collect', description: 'Store the numbers in a set.' },
    { id: 'check', label: 'Present', description: 'The candidate power of two is in nums, so try the next one.' },
    { id: 'found', label: 'Missing', description: 'The candidate is absent, so no subsequence OR can make it.' },
    { id: 'done', label: 'Complete', description: 'Report the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums: 1 to 30 integers from 1 to 1000, e.g. {"nums":[2,1]}',
  url: 'https://leetcode.com/problems/minimum-impossible-or/',
  complexity: 'O(n + log A) time and O(n) space for the set. The visualization caps the input at 30 values.',
  question: "Find the smallest power of two that cannot be formed as the OR of some subset of nums.",
  approaches: [
    { name: "Set of present values", intuition: "Put the values in a set and check each power of two in order until one is missing.", time: "O(n + log A)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,1]}' },
    { label: 'Example 2', input: '{"nums":[5,3,2]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7]}' },
    { label: 'Thirty values, extremes', input: '{"nums":[1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1]}' },
    { label: 'Long run: 30 values', input: '{"nums":[6,124,96,159,707,151,566,51,824,374,865,945,505,470,62,774,882,243,353,205,782,769,334,412,458,891,560,645,610,94]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <output aria-label="Numbers">{`nums: ${run.input.nums.join(', ')}`}</output>
    <output aria-label="Candidate">{`Candidate: ${step.candidate}${step.present.includes(step.candidate) ? ' (present in nums)' : ' (absent)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumImpossibleOr() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every value below the answer is an OR of some subsequence, and each power of two can only be produced by a subsequence that contains that power of two.</p>
    <p>So the first power of two missing from nums is the smallest impossible OR.</p>
  </>} />
}
