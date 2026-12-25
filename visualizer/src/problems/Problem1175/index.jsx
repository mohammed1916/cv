import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { phases, parseInput, buildTrace, code, python } from './algorithm'
import { Sequence, Vars } from './SeqKit'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Number n (1 to 100)',
  url: 'https://leetcode.com/problems/prime-arrangements/',
  complexity: 'Trial division tests each number up to its square root, about O(n√n) in total. The two factorials take O(n) multiplications.',
  question: "Count the ways to arrange prime-numbered and other positions so that prime positions are filled by primes.",
  intuition: "We count the primes, then multiply the two factorial group counts, and we stop once the product is reduced modulo 1,000,000,007.",
  approaches: [
    { name: "Count primes then factorials", intuition: "Count the primes up to n, then multiply the factorials of the prime and non-prime counts modulo a prime.", time: "O(n sqrt n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Seven', input: '7' },
    { label: 'Ten', input: '10' },
    { label: 'One', input: '1' },
    { label: 'Smallest after one', input: '2' },
    { label: 'Largest allowed', input: '100' },
    { label: 'Power of two', input: '64' },
    { label: 'Near the upper limit: 97', input: '97' },
  ],
}

export default function PrimeArrangements() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const { n, x, primeCount, primeSlots, otherSlots, answer, marks } = step.snapshot
    const known = new Map(marks.map(mark => [mark.x, mark.prime]))
    const values = Array.from({ length: n }, (_, i) => i + 1)
    const pointers = x === null || x === undefined ? {} : { x: x - 1 }
    const cellMarks = Object.fromEntries(values.map(value => [value - 1, known.get(value) === true ? 'written' : '']))
    return <>
      <Sequence label="Numbers 1 to n (green = prime)" values={values} pointers={pointers} marks={cellMarks} />
      <Vars vars={{ 'primes p': primeCount, 'other numbers n - p': n - primeCount, 'prime slots p!': primeSlots, 'other slots (n-p)!': otherSlots, answer }} />
      <output aria-label="Group counts">{step.message}</output>
      {run.result !== undefined && step.phase === 'done' && <p>Result: {run.result}</p>}
    </>
  }} renderReasoning={() => <>
    <p><strong>Split the positions:</strong> of the positions 1 to n, p are prime-numbered and n − p are not.</p>
    <p><strong>Count:</strong> the p prime values fill the prime positions in p! ways, and the other values fill the rest in (n − p)! ways. Multiply the two, modulo 1,000,000,007.</p>
  </>} />
}
