import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'With no presses, there is one way to write nothing.' },
    { id: 'run', label: 'Run', description: 'Count the ways to split a run of equal presses into letters.' },
    { id: 'multiply', label: 'Combine', description: 'Multiply the running total by the ways for this run.' },
    { id: 'done', label: 'Complete', description: 'Report the number of possible texts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with pressed_keys, a string of digits 2 to 9 (JSON)',
  url: 'https://leetcode.com/problems/count-number-of-texts/',
  complexity: 'O(n) time and O(n) space for n presses, with the total kept modulo 1000000007. The visualization caps input at 12 presses.',
  question: "Count the text messages that can be formed from a sequence of keypresses, where repeated presses of a key choose a letter.",
  approaches: [
    { name: "Run length dynamic programming", intuition: "Split each run of equal presses into groups of one to three (or one to four for 7 and 9) and multiply the group counts.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: four keys, sevens and a nine', input: '{"pressed_keys":"7779"}' },
    { label: 'Example 2', input: '{"pressed_keys":"7777"}' },
    { label: 'Single key press', input: '{"pressed_keys":"2"}' },
    { label: 'Run of four twos', input: '{"pressed_keys":"2222"}' },
    { label: 'Twelve nines', input: '{"pressed_keys":"999999999999"}' },
    { label: 'Long run: 12 presses', input: '{"pressed_keys":"379772272785"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Pressed keys" length={run.input.pressed_keys.length} valueAt={i => run.input.pressed_keys[i]}
      active={step.start} roleAt={i => (step.start >= 0 && i >= step.start && i < step.start + step.length ? 'run' : '')} />
    <output aria-label="Total">{step.ways.length > 0 ? `Ways for this run: ${step.ways.join(', ')}; total ${step.total}` : `Total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountNumberOfTexts() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each letter uses one to three presses of its key, or one to four for keys 7 and 9.</p>
    <p>Runs of different digits are independent, so the answer is the product of the ways for each run.</p>
  </>} />
}
