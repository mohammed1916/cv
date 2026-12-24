import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a running sum of zero.' },
    { id: 'sum', label: 'Add a prime', description: 'Add the next prime to the running sum.' },
    { id: 'stop', label: 'Stop', description: 'The running sum passed n.' },
    { id: 'done', label: 'Complete', description: 'Report the largest prime running sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Bound (JSON object with n)',
  url: 'https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/',
  complexity: 'O(sqrt(n) * number of primes added) time. The visualization caps n at 500.',
  question: "Find the largest prime that is the running sum of consecutive primes starting at 2 and not above n.",
  approaches: [
    { name: "Running prime sums", intuition: "Add primes in order and keep the largest running sum that is itself prime and at most n.", time: "O(sqrt(n) * primes added)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":20}' },
    { label: 'Example 2', input: '{"n":2}' },
    { label: "Smallest n", input: "{\"n\":1}" },
    { label: "Three", input: "{\"n\":3}" },
    { label: "Largest n", input: "{\"n\":500}" },
    { label: "Long run: LCG n", input: "{\"n\":476}" },
  ],
}

const renderVisualStep = ({ step }) => (
    <IndexedSequence label="Running prime sums" length={step.sums.length} valueAt={i => step.sums[i]}
      active={step.sums.length - 1} roleAt={i => (step.sums[i] === step.best ? 'best' : '')} />
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LargestPrimeFromConsecutivePrimeSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The running sums 2, 5, 10, 17, ... grow quickly, so only a few are at most n. The best answer is the largest one that is also prime.</p>
  </>} />
}
