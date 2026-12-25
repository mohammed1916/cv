import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Search range', description: 'Compute lcm and the initial bounds.' },
    { id: 'probe', label: 'Count up to mid', description: 'Inclusion-exclusion count of magical numbers at most mid.' },
    { id: 'shrink', label: 'Shrink', description: 'Keep the half that still contains the n-th number.' },
    { id: 'done', label: 'Complete', description: 'lo equals hi is the answer (mod 1e9+7).' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Input [n, a, b] (JSON)',
  url: 'https://leetcode.com/problems/nth-magical-number/',
  complexity: 'O(log(n * min(a, b))) time and O(1) space.',
  intuition: 'We halve the search range and repeat until lo meets hi, which is the smallest value with at least n magical numbers.',
  question: "Find the n-th positive integer divisible by a or b, modulo 1000000007.",
  approaches: [
    { name: "Binary search with inclusion-exclusion", intuition: "Binary search the value and count multiples of a or b up to it using the least common multiple.", time: "O(log(n * max(a, b)))", space: "O(1)" },
  ],
  examples: [
    { label: 'n=3, a=2, b=3', input: '[3,2,3]' },
    { label: 'n=4, a=2, b=3', input: '[4,2,3]' },
    { label: 'Large', input: '[1000000000,40000,39999]' },
    { label: 'One element', input: '[1,2,2]' },
    { label: 'Equal limits', input: '[10,3,3]' },
    { label: 'Largest n', input: '[1000000000,2,2]' },
    { label: 'Long run: large n, 1009 and 37', input: '[123456789,37,1009]' },
  ],
}

export default function NthMagicalNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ run, step }) => {
      const domainHi = run.input.n * Math.min(run.input.a, run.input.b)
      return <>
        <AnswerRangeBar title="Search for the n-th magical number" min={1} max={domainHi} low={step.lo} high={step.hi} probe={step.mid} verdict={step.count === null ? null : step.count >= run.input.n ? 'enough: hi moves down' : 'too few: lo moves up'} />
        <output aria-label="Count at mid">{step.count === null ? `Looking for the ${run.input.n}-th multiple of ${run.input.a} or ${run.input.b}.` : `count(${step.mid}) = ${step.count} vs target n = ${run.input.n}`}</output>
        {step.phase === 'done' && <output aria-label="Result">Answer {run.answer}, mod 1e9+7 = {run.result}</output>}
      </>
    }}
    renderReasoning={({ run, step }) => <>
      <p>{step.message}</p>
      <p><strong>Counting:</strong> numbers up to x divisible by a or b are x//a + x//b minus x//lcm, since multiples of lcm were counted twice (lcm = {run.lcm}).</p>
      <p>The count is monotone in x, so binary search finds the smallest x whose count reaches n; that x is itself magical.</p>
    </>} />
}
