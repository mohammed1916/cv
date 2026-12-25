import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with remainder zero and an empty answer.' },
    { id: 'digit', label: 'Digit', description: 'Extend the prefix by one digit and record divisibility.' },
    { id: 'done', label: 'Complete', description: 'Return the divisibility array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a digit string word and an integer m (JSON)',
  url: 'https://leetcode.com/problems/find-the-divisibility-array-of-a-string/',
  complexity: 'O(n) time and O(n) space. The visualization caps the string at 30 digits.',
  question: "For each prefix of a digit string, mark 1 if that prefix is divisible by m, else 0.",
  approaches: [
    { name: "Running remainder", intuition: "Carry the remainder forward digit by digit and test whether it is zero.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Seven digits, m nine', input: '{"word":"7710045","m":9}' },
    { label: 'Largest modulus', input: '{"word":"3141592","m":1000}' },
    { label: 'Single digit', input: '{"word":"7","m":1}' },
    { label: 'Repeated digits', input: '{"word":"1111","m":1}' },
    { label: 'Thirty nines, largest m', input: '{"word":"999999999999999999999999999999","m":1000}' },
    { label: 'Long run: thirty random digits', input: '{"word":"868422823767804841805104332797","m":997}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits and divisibility" length={run.input.word.length}
      valueAt={i => run.input.word[i]} active={Math.max(0, step.index)}
      roleAt={i => (i < step.answer.length ? (step.answer[i] ? 'divisible' : 'not divisible') : '')} />
    <output aria-label="Remainder">{`Remainder of the prefix: ${step.remainder}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DivisibilityArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The prefix value is divisible by m exactly when its remainder is zero.</p>
    <p>Appending a digit d maps remainder r to (10r + d) mod m, so no large number is ever built.</p>
  </>} />
}
