import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Digit sum', description: 'Check that the digit sum is even and split it in half.' },
    { id: 'digit', label: 'Digits', description: 'Decide how many copies of this digit go to even positions.' },
    { id: 'done', label: 'Complete', description: 'Report the balanced count modulo 1e9+7.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with num, a digit string (JSON)',
  url: 'https://leetcode.com/problems/count-number-of-balanced-permutations/',
  complexity: 'O(10 * L * (L / 2) * sum) time for L digits. The visualization caps num at 10 digits.',
  question: "Count permutations of a digit string whose even-position digits sum to the same total as the odd-position digits.",
  approaches: [
    { name: "Count by digit counts", intuition: "Choose how many of each digit go to the even positions, then count arrangements with combinatorics.", time: "O(10 * L * (L / 2) * sum)", space: "O(L * sum)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"num":"123"}' },
    { label: 'Repeated digits', input: '{"num":"11"}' },
    { label: 'Smallest input, two digits', input: '{"num":"10"}' },
    { label: 'Leading zeros', input: '{"num":"0000"}' },
    { label: 'Largest input, ten equal digits', input: '{"num":"1111111111"}' },
    { label: 'Long run: 10 digits', input: '{"num":"2874770664"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits (even and odd positions)" length={run.digits.length}
      valueAt={i => run.digits[i]} active={-1} roleAt={i => (i % 2 === 0 ? 'even position' : 'odd position')} />
    <output aria-label="Progress">{step.digit >= 0 ? `Digit ${step.digit} processed; ${step.reach} states reachable` : step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BalancedPermutations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A permutation is balanced when the digits at even positions and at odd positions have equal sums, so each has half the total.</p>
    <p>The count of arrangements is the sum over ways to choose which digits go to even positions, weighted by the ways to order each side.</p>
  </>} />
}
