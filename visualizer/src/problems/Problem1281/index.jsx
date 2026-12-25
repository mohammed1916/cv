import IndexedSequence from '../../components/shared/IndexedSequence'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1281',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (JSON)',
  url: 'https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/',
  complexity: 'O(d) time and O(1) extra space, where d is the number of decimal digits.',
  question: "Compute the difference between the product and the sum of the digits of an integer.",
  approaches: [
    { name: "Digit loop", intuition: "Peel off digits with division and remainder, updating the product and sum.", time: "O(d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four digits', input: '{"n":3945}' },
    { label: 'Contains a zero', input: '{"n":1002}' },
    { label: 'Single digit', input: '{"n":7}' },
    { label: 'Largest n', input: '{"n":100000}' },
    { label: 'Repeated digits', input: '{"n":1111}' },
    { label: 'Long run: five digits', input: '{"n":87654}' },
  ],
}

export default function DigitProductAndSum() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const { digits, index, digit, product, total } = step.snapshot
    return <>
      <IndexedSequence label="Digits of n, read left to right" length={digits.length} active={index}
        valueAt={k => digits[k]} roleAt={k => k === index ? 'digit pointer' : ''} />
      <p>{digit === null ? `Number: ${run.input.n}` : `Current digit: ${digit}`}</p>
      <p>Product so far: {product} · Sum so far: {total}</p>
    </>
  }} renderReasoning={() => <>
    <p><strong>Two accumulators:</strong> one digit pass builds both the product and the sum, so the number is read only once.</p>
    <p><strong>Zero digits:</strong> a single zero makes the product zero, which the same loop handles without special cases.</p>
  </>} />
}
