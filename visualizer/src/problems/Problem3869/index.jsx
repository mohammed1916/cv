import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3869,
  phases: [
    { id: 'start', label: 'Start', description: 'No number has been checked yet.' },
    { id: 'count', label: 'Fancy', description: 'This number is fancy, so count it.' },
    { id: 'skip', label: 'Not fancy', description: 'Neither its digits nor its digit sum is good.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Range (JSON object with l and r)',
  url: 'https://leetcode.com/problems/count-fancy-numbers-in-a-range/',
  complexity: 'O((r - l) * digits) for this teaching version. The Python solution uses digit DP for the full range up to 10^15.',
  question: "Count the numbers in a range that are fancy, meaning the number or its digit sum has strictly monotone digits.",
  approaches: [
    { name: "Check each number", intuition: "Test every number in the range directly for monotone digits.", time: "O((r - l) * d)", space: "O(d)" },
    { name: "Digit dynamic programme", intuition: "Count monotone digit patterns across the full range.", time: "O(d * states)", space: "O(states)" },
  ],
  examples: [
    { label: 'Range of fifty-five numbers', input: '{"l":40,"r":95}' },
    { label: 'Digit sum', input: '{"l":12340,"r":12341}' },
    { label: 'Neither', input: '{"l":123456788,"r":123456788}' },
    { label: 'Single integer', input: '{"l":1,"r":1}' },
    { label: 'Upper limit single', input: '{"l":1000000000000000,"r":1000000000000000}' },
    { label: 'Top of range, 61 values', input: '{"l":999999999999940,"r":1000000000000000}' },
    { label: 'Long run: 61 values', input: '{"l":123456789012345,"r":123456789012405}' },
  ],
}

const values = run => Array.from({ length: run.input.r - run.input.l + 1 }, (_, i) => run.input.l + i)

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Range" length={values(run).length} valueAt={i => values(run)[i]} active={step.x === null ? -1 : step.x - run.input.l} />
    <output aria-label="Count">{`Fancy so far: ${step.count}${step.x === null ? '' : `, digit sum ${step.total}`}`}</output>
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

export default function CountFancyNumbers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A good number has strictly monotone digits, and a single digit is always good. A number is fancy if it is good, or if its digit sum is good.</p>
  </>} />
}
