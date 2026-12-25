import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const isPrime = x => {
  if (x < 2) return false
  for (let d = 2; d * d <= x; d++) if (x % d === 0) return false
  return true
}

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No prime position is known yet.' },
    { id: 'left', label: 'From left', description: 'Find the first prime.' },
    { id: 'right', label: 'From right', description: 'Find the last prime.' },
    { id: 'done', label: 'Complete', description: 'Report the distance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers from 1 to 100 (JSON), at least one prime',
  url: 'https://leetcode.com/problems/maximum-prime-difference/',
  complexity: 'O(n sqrt(V)) time and O(1) extra space. The visualization caps input at 15 values.',
  question: "Find the largest distance between the indices of two prime numbers in an array.",
  approaches: [
    { name: "First and last prime", intuition: "The widest pair of primes always uses the first prime from the left and the last prime from the right.", time: "O(n sqrt(V))", space: "O(1)" },
  ],
  examples: [
    { label: 'Prime hidden among composites', input: '[9,12,7,15]' },
    { label: 'Only prime is two', input: '[8,25,49,2]' },
    { label: "Single prime", input: "[2]" },
    { label: "Equal primes", input: "[5,5,5]" },
    { label: "Longest allowed: 15 values", input: "[1,100,1,100,1,100,1,100,1,100,1,100,1,100,97]" },
    { label: "Long run: 15 values", input: "[89,66,85,60,67,54,57,60,99,66,9,52,15,6,25]" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.length} valueAt={i => run.input[i]} roleAt={i => (isPrime(run.input[i]) ? 'prime' : '')} active={step.index} />
    <output aria-label="Primes">{`First prime at ${step.first ?? '—'}, last prime at ${step.last ?? '—'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumPrimeDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The widest pair of primes always uses the first prime from the left and the last prime from the right.</p>
    <p>Any other pair of primes lies inside that span, so it cannot be wider.</p>
  </>} />
}
