import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'init', label: 'Setup', description: 'Start the count and copy the number.' },
    { id: 'scan', label: 'Digit', description: 'Read the last digit of the copy.' },
    { id: 'check', label: 'Divides?', description: 'Check whether the digit leaves remainder 0.' },
    { id: 'update', label: 'Update', description: 'Count the digit and drop it from the copy.' },
    { id: 'done', label: 'Result', description: 'Return the count.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Number object (JSON, e.g. {"num": 363})',
  url: 'https://leetcode.com/problems/count-the-digits-that-divide-a-number/',
  complexity: 'O(log num) time and O(1) space. The visualization accepts num up to 10^9 without zero digits.',
  question: "Count the digits of num that divide num.",
  approaches: [
    { name: "Check each digit", intuition: "Take each digit by repeated division and test whether it divides num.", time: "O(log num)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single digit', input: '{"num": 7}' },
    { label: 'Repeated digit', input: '{"num": 363}' },
    { label: 'All digits divide', input: '{"num": 1224}' },
    { label: 'Smallest value', input: '{"num":1}' },
    { label: 'Two equal digits', input: '{"num":11}' },
    { label: 'Largest allowed value', input: '{"num":999999999}' },
    { label: 'Long run: nine digits', input: '{"num":987654321}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="Digits read from the right"
            length={step.digits.length}
            active={step.digitIndex}
            valueAt={(i) => step.digits[i]}
            roleAt={(i) => (i < step.digitIndex ? 'read' : '')}
          />
          <output aria-label="Digit count so far">Count: {step.count} for {run.input.num}</output>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountDigitsThatDivide() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
