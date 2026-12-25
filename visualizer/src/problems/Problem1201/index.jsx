import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the answer range from one to n times the smallest divisor.' },
    { id: 'probe', label: 'Probe', description: 'Count the divisible numbers up to the middle value.' },
    { id: 'done', label: 'Complete', description: 'Report the nth divisible number.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n, a, b and c',
  url: 'https://leetcode.com/problems/ugly-number-iii/',
  complexity: 'O(log(n * min)) probes, each with constant-time inclusion-exclusion. The visualization caps each value at 20.',
  question: "Find the n-th positive integer divisible by at least one of three given numbers.",
  intuition: "We test a middle bound and repeat, halving the range, until low and high meet.",
  approaches: [
    { name: "Binary search with inclusion-exclusion", intuition: "Count multiples up to a guess with inclusion-exclusion over pairs and the triple, then binary search.", time: "O(log(n x min))", space: "O(1)" },
  ],
  examples: [
    { label: 'Seven with steps 2, 5 and 9', input: '{"n":7,"a":2,"b":5,"c":9}' },
    { label: 'Twelve with shared factors', input: '{"n":12,"a":6,"b":8,"c":10}' },
    { label: 'Every number divisible by one', input: '{\"n\":1,\"a\":1,\"b\":1,\"c\":1}' },
    { label: 'Equal divisors, no overlap to remove', input: '{\"n\":10,\"a\":4,\"b\":4,\"c\":4}' },
    { label: 'Largest allowed values', input: '{\"n\":20,\"a\":20,\"b\":20,\"c\":20}' },
    { label: 'Long run: largest n with small divisors', input: '{\"n\":20,\"a\":2,\"b\":3,\"c\":5}' },
  ],
}

export default function UglyNumberThree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const { n, a, b, c } = run.input
    const max = n * Math.min(a, b, c)
    return <>
      <AnswerRangeBar title="Answer search" min={1} max={max} low={step.low} high={step.high} probe={step.mid} verdict={step.found !== null && step.found >= n} />
      <output aria-label="Search">{step.mid === null
        ? `lo = ${step.low}, hi = ${step.high}. The answer is the ${n}th number divisible by ${a}, ${b} or ${c}.`
        : `lo = ${step.low}, hi = ${step.high}, mid = ${step.mid}: ${step.found} numbers up to mid, need ${n}.`}</output>
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Inclusion-exclusion counts numbers divisible by at least one divisor, subtracting the overlaps of each pair and adding back the triple overlap.</p>
  </>} />
}
