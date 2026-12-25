import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The digits of s.' },
    { id: 'round', label: 'Round', description: 'Replace each neighbor pair with its sum mod 10.' },
    { id: 'done', label: 'Complete', description: 'Compare the last two digits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (digit string, 3 to 30 digits)',
  url: 'https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/',
  complexity: 'O(n^2) time for the rounds. The visualization caps s at 30 digits.',
  question: "Repeatedly replace a digit string by pairwise sums mod 10 until two digits remain, then check whether they are equal.",
  approaches: [
    { name: "Simulate the rounds", intuition: "Apply each round directly to the digit string until two digits are left.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"3902"}' },
    { label: 'Example 2', input: '{"s":"34789"}' },
    { label: 'Smallest string', input: '{"s":"123"}' },
    { label: 'Repeated digit tie', input: '{"s":"5555"}' },
    { label: 'Longest string: 30 digits', input: '{"s":"987654321098765432109876543210"}' },
    { label: 'Long run: 30 digits', input: '{"s":"470080430063867487865425307035"}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label={`Digits after round ${step.round}`} length={step.row.length} valueAt={i => step.row[i]} active={-1} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EqualDigitsAfterOps() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each round shortens the string by one digit, so the process ends with exactly two digits to compare.</p>
  </>} />
}
