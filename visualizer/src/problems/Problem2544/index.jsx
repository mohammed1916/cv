import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'init', label: 'Setup', description: 'Start the total at 0 with a positive sign.' },
    { id: 'scan', label: 'Digit', description: 'Read the next digit from the left.' },
    { id: 'update', label: 'Update', description: 'Add the signed digit and flip the sign.' },
    { id: 'done', label: 'Result', description: 'Return the signed total.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Number object (JSON, e.g. {"n": 521})',
  url: 'https://leetcode.com/problems/alternating-digit-sum/',
  complexity: 'O(d) time and O(d) space for d digits, where d is at most 10. The visualization accepts n up to 10^9.',
  question: "Compute the alternating digit sum of a number, positive for the first digit and alternating after that.",
  approaches: [
    { name: "Single pass with signs", intuition: "Read the digits and flip the sign after each one.", time: "O(d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '{"n": 521}' },
    { label: 'Repeated digit', input: '{"n": 111}' },
    { label: 'Cancels to zero', input: '{"n": 886996}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Repeated digits 22222', input: '{"n":22222}' },
    { label: 'Largest allowed n', input: '{"n":1000000000}' },
    { label: 'Long run: nine digit n', input: '{"n":110660747}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="Digits of n (most significant first)"
            length={step.digits.length}
            active={step.index}
            valueAt={(i) => `${i % 2 === 0 ? '+' : '-'}${step.digits[i]}`}
            roleAt={(i) => (i % 2 === 0 ? 'positive' : 'negative')}
          />
          <output aria-label="Running total">Total: {step.total} for {run.input.n}</output>
        </>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AlternatingDigitSum() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
