import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Range', description: 'Set up the numbers to test.' },
    { id: 'keep', label: 'Keep', description: 'Every digit divides the number.' },
    { id: 'reject', label: 'Reject', description: 'A zero digit or a non-divisor disqualifies it.' },
    { id: 'done', label: 'Complete', description: 'Return every number that passed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'left and right (JSON object)',
  url: 'https://leetcode.com/problems/self-dividing-numbers/',
  complexity: 'O(R * d) time for R numbers with d digits each, and O(output) extra space.',
  question: "List the numbers in a range that are divisible by each of their nonzero digits.",
  approaches: [
    { name: "Digit check per number", intuition: "Check each number's digits and reject any that do not divide it.", time: "O(R log R)", space: "O(1)" },
  ],
  examples: [
    { label: 'Small range', input: '{"left":8,"right":16}' },
    { label: 'Two digits', input: '{"left":30,"right":40}' },
    { label: 'Single number', input: '{"left":1,"right":1}' },
    { label: 'Excluded because of a zero digit', input: '{"left":10,"right":10}' },
    { label: 'Upper bound', input: '{"left":9990,"right":10000}' },
    { label: 'Long run: 1 to 10000', input: '{"left":1,"right":10000}' },
  ],
}

export default function SelfDividingNumbers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <RecordStateTable label={`Digits of ${step.n}`} columns={['digit', 'divides?']}
      rows={step.digits.map(d => ({ digit: d.digit, 'divides?': d.divides ? 'yes' : 'no' }))} activeRow={-1} />
    <output aria-label="Kept so far">{`Kept so far: ${step.result.join(', ') || 'none'}`}</output>
    <p role="status">{step.message}</p>
  </>} renderReasoning={() => <>
    <p>Each digit is taken from the right with a remainder check. A zero digit can never be used as a divisor, so it disqualifies the number outright.</p>
    <p>The number must be divided by every one of its digits, which is why a single failing digit ends the check early.</p>
  </>} />
}
