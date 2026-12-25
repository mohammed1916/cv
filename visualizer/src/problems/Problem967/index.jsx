import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty number.' },
    { id: 'extend', label: 'Append a digit', description: 'Only digits that differ by exactly k from the previous one are tried.' },
    { id: 'complete', label: 'Full number', description: 'A number with n digits is valid.' },
    { id: 'done', label: 'Complete', description: 'Every valid number has been found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'n and k (JSON)',
  url: 'https://leetcode.com/problems/numbers-with-same-consecutive-differences/',
  complexity: 'Proportional to the number of answers times n. The visualization caps n at 5.',
  question: "List all n-digit numbers without leading zeros whose adjacent digits differ by exactly k.",
  intuition: "We add one digit at a time and repeat, backtracking when no digit fits, until every number has n digits.",
  approaches: [
    { name: "DFS over digits", intuition: "Choose each next digit as the previous digit plus or minus k when it is in range.", time: "O(output * n)", space: "O(n) plus output" },
  ],
  examples: [
    { label: 'Three digits, difference two', input: '{"n":3,"k":2}' },
    { label: 'Zero difference', input: '{"n":2,"k":0}' },
    { label: 'Largest n and k', input: '{"n":5,"k":9}' },
    { label: 'Smallest n, largest k', input: '{"n":2,"k":9}' },
    { label: 'n = 5, zero difference', input: '{"n":5,"k":0}' },
  ],
}

export default function SameConsecutiveDifferences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label={`Digits (${run.input.n} needed)`} length={run.input.n} active={step.digits.length - 1}
      valueAt={i => (i < step.digits.length ? step.digits[i] : '·')} />
    <output aria-label="Found">{`Found so far: ${step.results.length ? step.results.join(', ') : 'none'}`}</output>
  </>} renderReasoning={() => <>
    <p>Build the number from the left. Each new digit must differ from the one before by exactly k, so most digits are ruled out at once.</p>
    <p>A finished number is kept; the search then backtracks to try the other digits.</p>
  </>} />
}
