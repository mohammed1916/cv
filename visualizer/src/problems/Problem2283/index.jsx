import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin checking from position 0.' },
    { id: 'match', label: 'Match', description: 'The count of this digit equals the digit at this position.' },
    { id: 'mismatch', label: 'Mismatch', description: 'The count and the stored digit differ, so the answer is false.' },
    { id: 'done', label: 'Complete', description: 'Report the result.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digits as a JSON string',
  url: 'https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/',
  complexity: 'O(n^2) time for n digits; the visualization caps input at 10 digits.',
  question: "Check whether, for every index i, the digit at position i equals how many times the digit i appears in the string.",
  approaches: [
    { name: "Count then compare", intuition: "For each index, count the occurrences of that index digit in the string and compare with the digit at that index.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four digit string', input: '"5902"' },
    { label: 'Digits with a repeat', input: '"7717"' },
    { label: 'Single zero digit', input: '"0"' },
    { label: 'Repeated digits', input: '"11111"' },
    { label: 'Ten digits, descending', input: '"9876543210"' },
    { label: 'Long run: 10 digits', input: '"5555313515"' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Number" length={run.input.length} valueAt={i => run.input[i]} active={step.index} roleAt={i => (i < step.index ? 'checked' : '')} />
    <output aria-label="Current check">{step.index < 0 ? 'No position checked yet' : `Digit ${step.index} appears ${step.count} times; position ${step.index} holds ${step.expected}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EqualDigitCountAndValue() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Position i must hold the number of times the digit i appears in the whole string, so every position is a claim about the full string.</p>
    <p>Stopping at the first false claim is enough, because one wrong position already makes the number invalid.</p>
  </>} />
}
