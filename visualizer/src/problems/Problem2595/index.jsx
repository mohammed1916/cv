import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Both counts start at zero.' },
    { id: 'bit', label: 'Bit', description: 'Check the bit at this position and count it by parity.' },
    { id: 'done', label: 'Complete', description: 'Report the even and odd counts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": integer from 1 to 1000}',
  url: 'https://leetcode.com/problems/number-of-even-and-odd-bits/',
  complexity: 'O(log n) time and O(1) extra space.',
  question: "Count the even-indexed and odd-indexed set bits of a number.",
  approaches: [
    { name: "Walk the bits", intuition: "Read the bits from low to high and count them by the parity of their position.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":50}' },
    { label: 'Example 2', input: '{"n":2}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Small even n', input: '{"n":4}' },
    { label: 'Largest n', input: '{"n":1000}' },
    { label: 'Long run: n = 997', input: '{"n":997}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Bits of n, from position 0 upward" length={step.bits.length} valueAt={i => step.bits[i]} active={step.bit}
      roleAt={i => (step.bits[i] ? (i % 2 === 0 ? 'even position' : 'odd position') : '')} />
    <output aria-label="Counts">{`Even: ${step.even}, odd: ${step.odd}`}</output>
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EvenOddBits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each bit has a position, and only the parity of the position matters, so the count is a single pass over the bits.</p>
  </>} />
}
