import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the digit total to zero.' },
    { id: 'digit', label: 'Digit', description: 'Take the last digit and add it to the total.' },
    { id: 'done', label: 'Check', description: 'Test whether x is divisible by its digit sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with x from 1 to 100, for example {"x":18}',
  url: 'https://leetcode.com/problems/harshad-number/',
  complexity: 'O(d) time for d digits.',
  question: "Return the digit sum of x when x is divisible by its digit sum, and -1 otherwise.",
  approaches: [
    { name: "Digit sum then remainder", intuition: "Add the digits, then test the remainder of x against that sum.", time: "O(d) for d digits", space: "O(1)" },
  ],
  examples: [
    { label: 'Harshad', input: '{"x":18}' },
    { label: 'Not Harshad', input: '{"x":23}' },
    { label: "Smallest value", input: "{\"x\":1}" },
    { label: "Largest value", input: "{\"x\":100}" },
    { label: "Digit sum divides x", input: "{\"x\":81}" },
    { label: "Digit sum does not divide x", input: "{\"x\":99}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits of x" length={run.digits.length} valueAt={index => run.digits[index]} active={step.digit ?? -1} />
    <output aria-label="Digit sum">{`Digit sum so far: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function HarshadNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A Harshad number is divisible by the sum of its digits. Add the digits first, then test the remainder.</p>
    <p>If the remainder is not zero, the answer is -1.</p>
  </>} />
}
