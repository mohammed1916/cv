import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty set of primes.' },
    { id: 'value', label: 'Value', description: 'Take the next element.' },
    { id: 'try', label: 'Try', description: 'Test the next possible divisor.' },
    { id: 'factor', label: 'Factor', description: 'Record a prime that divides the element.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers from 2 to 1000 (JSON)',
  url: 'https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/',
  complexity: 'O(n sqrt(V)) time and O(k) space for k distinct primes. The visualization caps input at 10 values.',
  question: "Count the distinct prime factors of the product of all numbers in the array.",
  approaches: [
    { name: "Factor each value", intuition: "Factor every value by trial division and collect the distinct primes in a set.", time: "O(n sqrt(V))", space: "O(k)" },
  ],
  examples: [
    { label: 'Seven values with shared factors', input: '[12,30,18,45,7,21,9]' },
    { label: 'Example 2', input: '[21,4,7]' },
    { label: 'Single value', input: '[1000]' },
    { label: 'Equal values', input: '[6,6,6]' },
    { label: 'Largest values', input: '[1000,999,997,991,983,977,971,967,953,947]' },
    { label: 'Long run: 10 values', input: '[273,664,868,430,286,70,809,363,17,241]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.length} valueAt={i => run.input[i]} active={step.index} />
    <output aria-label="Primes found">{`Primes so far: ${step.found.length ? step.found.join(', ') : 'none'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DistinctPrimeFactors() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A prime divides the product exactly when it divides at least one element, so the product itself is never needed.</p>
    <p>Trial division up to the square root removes each element's prime factors; anything left over is a prime.</p>
  </>} />
}
