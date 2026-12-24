import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the given number.' },
    { id: 'advance', label: 'Next arrangement', description: 'Step to the next larger arrangement of the same digits.' },
    { id: 'swap', label: 'Bring digit', description: 'Move the target digit forward by adjacent swaps.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum number of adjacent swaps.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with num (2 to 10 digits as a string) and k (1 to 30)',
  url: 'https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/',
  complexity: 'O(k * n + n^2) time for the steps and the swap count, where n is the number of digits.',
  question: "Given a digit string and k, find the minimum number of adjacent swaps that turns the string into its k-th smallest permutation.",
  approaches: [
    { name: "Next permutation then greedy swaps", intuition: "Advance to the k-th permutation with next-permutation steps, then move each digit into place with the fewest adjacent swaps.", time: "O(k * n + n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Ascending digits, k 3', input: '{"num":"1234","k":3}' },
    { label: 'Own: 3120, k 1', input: '{"num":"3120","k":1}' },
  { label: 'Two digits', input: "{\"num\":\"12\",\"k\":1}" },
  { label: 'Repeated digits', input: "{\"num\":\"1112\",\"k\":1}" },
  { label: 'Largest k for ten digits', input: "{\"num\":\"0123456789\",\"k\":30}" },
  { label: 'Long run: eight digits', input: "{\"num\":\"13579246\",\"k\":10}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Digits being rearranged" length={step.digits.length} valueAt={i => step.digits[i]} active={step.index} roleAt={i => (i < step.index ? 'placed' : '')} />
    <output aria-label="Swaps so far">{`Adjacent swaps so far: ${step.swaps}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumSwapsKthSmallest() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The wonderful integers are the arrangements of the digits, listed in increasing order, so the kth one is k next-arrangement steps away.</p>
    <p>Moving each target digit forward to its place is the fewest adjacent swaps, because each swap moves one digit by one position.</p>
  </>} />
}
