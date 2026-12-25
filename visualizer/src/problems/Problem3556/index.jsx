import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no primes found.' },
    { id: 'prime', label: 'Prime found', description: 'A substring reads as a prime that has not been counted yet.' },
    { id: 'done', label: 'Complete', description: 'Add the three largest distinct primes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s, a digit string (JSON)',
  url: 'https://leetcode.com/problems/sum-of-largest-prime-substrings/',
  complexity: 'O(n^2 * sqrt(V)) time for n digits and substring value V. The visualization caps s at 10 digits.',
  question: "Sum the largest prime value found among substrings of a digit string.",
  approaches: [
    { name: "Sieve and enumerate", intuition: "Build a prime sieve, then check every substring value.", time: "O(n^2 sqrt(V))", space: "O(V)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"12234"}' },
    { label: 'Example 2', input: '{"s":"111"}' },
    { label: 'Single digit', input: '{"s":"7"}' },
    { label: 'Zeros', input: '{"s":"0000"}' },
    { label: 'Ten nines', input: '{"s":"9999999999"}' },
    { label: 'Long run: 10 digits', input: '{"s":"6002209585"}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Digits" length={run.input.s.length} valueAt={i => run.input.s[i]} active={-1} />
  <output aria-label="Primes">{`Distinct primes found: ${step.found.join(', ') || 'none yet'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function SumOfLargestPrimeSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A set keeps each prime once, so repeated substrings do not inflate the sum.</p>
  </>} />
}
