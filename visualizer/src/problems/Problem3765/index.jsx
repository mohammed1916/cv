import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Digits', description: 'Read the digits of the number.' },
    { id: 'check', label: 'Check piece', description: 'Test one prefix or suffix for primality.' },
    { id: 'done', label: 'Complete', description: 'Report whether every piece is prime.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Number (JSON object with num)',
  url: 'https://leetcode.com/problems/complete-prime-number/',
  complexity: 'O(d * sqrt(num)) time for d digits. The visualization caps the value at 10^9.',
  question: "Decide whether every digit prefix and every digit suffix of a number is prime.",
  approaches: [
    { name: "Test each piece for primality", intuition: "Split the digits into every prefix and suffix and test each piece with trial division.", time: "O(d * sqrt(num))", space: "O(d)" },
  ],
  examples: [
    { label: 'Complete', input: '{"num":23}' },
    { label: 'Not complete', input: '{"num":39}' },
    { label: 'Single prime', input: '{"num":7}' },
    { label: "Smallest value", input: "{\"num\":1}" },
    { label: "Two digits", input: "{\"num\":10}" },
    { label: "Largest value", input: "{\"num\":1000000000}" },
    { label: "Long run: 9-digit value", input: "{\"num\":111663568}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const digits = String(run.input.num)
    const roleAt = i => (step.span && i >= step.span[0] && i < step.span[1] ? 'piece' : '')
    return <IndexedSequence label="Digits" length={digits.length} valueAt={i => digits[i]} active={step.span ? step.span[0] : -1} roleAt={roleAt} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CompletePrimeNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A prefix or suffix is read as an integer, so leading zeros in a suffix are dropped.</p>
  </>} />
}
