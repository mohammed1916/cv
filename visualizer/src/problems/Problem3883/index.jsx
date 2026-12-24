import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3883,
  phases: [
    { id: 'start', label: 'Position 0', description: 'Values with the first digit sum start with one way each.' },
    { id: 'position', label: 'Next position', description: 'Each allowed value inherits the total of ways from smaller values.' },
    { id: 'done', label: 'Complete', description: 'Add up all ways for the final position.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digit sums (JSON object with digit_sum)',
  url: 'https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/',
  complexity: 'O(n * 5001) time with digit sums cached per value. The visualization caps input at 6 positions.',
  question: "Count non-decreasing arrays whose digit sums match given values.",
  approaches: [
    { name: "Table of ways per value", intuition: "Walk the positions with a table of ways per value, letting each value inherit the running total of smaller values.", time: "O(n * 5001)", space: "O(5001)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"digit_sum":[25,1]}' },
    { label: 'Example 2', input: '{"digit_sum":[1]}' },
    { label: 'Impossible', input: '{"digit_sum":[2,49,23]}' },
    { label: 'Single zero sum', input: '{"digit_sum":[0]}' },
    { label: 'Equal sums', input: '{"digit_sum":[7,7,7]}' },
    { label: 'Largest sums, six entries', input: '{"digit_sum":[50,50,50,50,50,50]}' },
    { label: 'Long run: 6 entries', input: '{"digit_sum":[22,30,44,13,14,28]}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Digit sums per position" length={run.input.digit_sum.length} valueAt={i => run.input.digit_sum[i]} active={step.position} />
    <output aria-label="Ways">{`Position ${step.position}, ways ${step.total ?? '-'}, result ${step.result ?? 'pending'}`}</output>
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

export default function CountNonDecreasingDigitSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A value at one position may follow any value that is no larger at the previous position. The running total supplies that count in one pass.</p>
  </>} />
}
