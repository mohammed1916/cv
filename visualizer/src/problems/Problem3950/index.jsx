import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3950,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the lowest bit.' },
    { id: 'scan', label: 'Scan', description: 'Read the next bit and compare it with the previous one.' },
    { id: 'pair', label: 'Pair', description: 'Two set bits in a row form a pair.' },
    { id: 'done', label: 'Return', description: 'The answer is true only when exactly one pair appeared.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"n": n}',
  url: 'https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/',
  complexity: 'O(log n) time and O(1) extra space.',
  question: "Count the places in a number's binary form where two set bits sit side by side, scanning from the lowest bit.",
  approaches: [
    { name: "Bit scan", intuition: "Shift the number right one bit at a time and count positions where the low two bits are both set.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":6}' },
    { label: 'Example 2', input: '{"n":5}' },
    { label: 'Empty input', input: '{"n":0}' },
    { label: 'Single', input: '{"n":1}' },
    { label: 'Largest allowed n', input: '{"n":100000}' },
    { label: 'Long run: n = 4096', input: '{"n":4096}' },
  ],
}

const renderTrace = ({ step }) => <>
    <output aria-label="Binary form">{`Binary of n: ${step.bits}. Pairs so far: ${step.pairs}.`}</output>
    <output aria-label="Step message">{step.message}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function ExactlyOneConsecutiveSetBits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Two neighbouring positions are both set exactly when the bit and the one before it are both 1.</p>
    <p>Counting those positions and checking for exactly one answers the question in one pass over the bits.</p>
  </>} />
}
