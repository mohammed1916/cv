import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the digit sum to zero and the digit product to one.' },
    { id: 'digit', label: 'Digit', description: 'Add the digit to the sum and multiply it into the product.' },
    { id: 'done', label: 'Check', description: 'Test whether n is divisible by sum plus product.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n from 1 to 100000, for example {"n":23}',
  url: 'https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/',
  complexity: 'O(d) time for d digits.',
  question: "Check whether n is divisible by the sum of its digits plus the product of its digits.",
  approaches: [
    { name: "Digit pass", intuition: "Read the digits once to get their sum and product, then test divisibility.", time: "O(d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":23}' },
    { label: 'Zero digit', input: '{"n":10}' },
    { label: 'Single one digit', input: '{"n":1}' },
    { label: 'Repeated digits', input: '{"n":11}' },
    { label: 'Largest n', input: '{"n":100000}' },
    { label: 'Long run: n = 99999', input: '{"n":99999}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Digits of n" length={run.digits.length} valueAt={index => run.digits[index]} active={step.position ?? -1} />
  <output aria-label="Digit sum and product">{`Sum: ${step.total}. Product: ${step.product}.`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function DigitSumProduct() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>The divisor is the sum of the digits plus their product. One pass over the digits gives both values.</p>
    <p>A product with a zero digit is zero, so the divisor is just the digit sum in that case.</p>
  </>} />
}
