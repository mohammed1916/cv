import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'target', label: 'Target gcd', description: 'Take the gcd of every value in nums_divide.' },
    { id: 'scan', label: 'Scan sorted', description: 'Walk the sorted nums until one value divides the gcd.' },
    { id: 'done', label: 'Complete', description: 'Report the number of deletions, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and nums_divide (JSON)',
  url: 'https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/',
  complexity: 'O(n log n) time for n values in nums, dominated by the sort. The visualization caps the sizes.',
  question: "Find the fewest deletions from one array so that the smallest remaining value divides a second array's values.",
  approaches: [
    { name: "GCD of the second array", intuition: "The smallest value that can remain must divide the GCD of the second array, so sort the first array and find the first value dividing that GCD.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: three and two divisors', input: '{"nums":[4,8,5],"nums_divide":[12,20]}' },
    { label: 'Impossible', input: '{"nums":[4,3,6],"nums_divide":[8,2,6,10]}' },
    { label: 'Single values', input: '{"nums":[1],"nums_divide":[1]}' },
    { label: 'Equal values', input: '{"nums":[6,6,6],"nums_divide":[6,12]}' },
    { label: 'Largest lists', input: '{"nums":[50,49,48,47,46,45,44,43],"nums_divide":[50,25,10,5,2,1]}' },
    { label: 'Long run: 8 and 6 values', input: '{"nums":[8,45,39,22,30,13,35,6],"nums_divide":[47,13,17,47,19,48]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <p><strong>Gcd of nums_divide:</strong> {step.g}</p>
    <IndexedSequence label="Sorted nums" length={run.sorted.length} valueAt={i => run.sorted[i]} active={step.index}
      roleAt={i => (step.index >= 0 && i < step.index ? 'deleted' : '')} />
    <output aria-label="Result">{step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MinimumDeletionsDivisible() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The kept minimum must divide every value in nums_divide, which is the same as dividing their gcd.</p>
    <p>Scanning sorted values from the smallest, the first divisor of the gcd is the best kept minimum, and every smaller value has to go.</p>
  </>} />
}
