import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { Sequence, Vars } from './SeqKit'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with an integer n (JSON)',
  intuition: 'We do this step and repeat it for each digit until every digit has been raised to the digit count and added, then the total is compared with n.',
  url: 'https://leetcode.com/problems/armstrong-number/',
  complexity: 'O(d) time for d digits and O(d) extra space for the digits. The visualization accepts n up to 100000000.',
  question: "Decide whether a number equals the sum of its digits raised to the number of digits.",
  approaches: [
    { name: "Digit power sum", intuition: "Split the number into digits, raise each to the digit count, and compare the sum with the number.", time: "O(d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Three digits', input: '{"n":370}' },
    { label: 'Not Armstrong', input: '{"n":10}' },
    { label: 'Four digits', input: '{"n":9474}' },
    { label: 'Single digit', input: '{"n":7}' },
    { label: 'Armstrong 153', input: '{"n":153}' },
    { label: 'Largest allowed n', input: '{"n":100000000}' },
    { label: 'Long run: eight digits', input: '{"n":24678050}' },
  ],
}

export default function ArmstrongNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const { digits, k, total, n, current } = step.snapshot
    const pointers = current === null || current === undefined ? {} : { digit: current }
    return <>
      <Sequence label={`Digits of ${n}, each raised to the power ${k}`} values={digits} pointers={pointers} />
      <Vars vars={{ 'digit count k': k, 'running total': total, n }} />
      <output aria-label="Result">{step.message}</output>
    </>
  }} renderReasoning={() => <p>An Armstrong number equals the sum of its digits, each raised to the number of digits. The running total is compared with n once every digit has been added.</p>} />
}
