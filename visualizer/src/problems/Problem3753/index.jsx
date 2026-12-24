import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Subtract the prefix up to num1 - 1 from the prefix up to num2.' },
    { id: 'upper', label: 'Upper bound', description: 'Digit DP for every number up to num2.' },
    { id: 'lower', label: 'Lower bound', description: 'Digit DP for every number up to num1 - 1.' },
    { id: 'done', label: 'Complete', description: 'Report the difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with num1 and num2, for example {"num1":120,"num2":130}',
  url: 'https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/',
  complexity: 'O(d * 10 * 2 * 2 * 11) states for d digits. The visualization caps the bound at 10^6.',
  question: "Compute the total waviness of all integers in a range given by two bounds.",
  approaches: [
    { name: "Digit DP with subtraction", intuition: "Count completions and their waviness digit by digit, then subtract the prefix before the lower bound.", time: "O(d * 10 * 2 * 2 * 11)", space: "O(d * 10)" },
    { name: "Brute force over the range", intuition: "Check every number in the range directly.", time: "O(range * d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Range three to fifteen', input: '{"num1":3,"num2":15}' },
    { label: 'Range far from one', input: '{"num1":500000,"num2":500020}' },
    { label: "Single number", input: "{\"num1\":1,\"num2\":1}" },
    { label: "Small range", input: "{\"num1\":1,\"num2\":10}" },
    { label: "Top of the range", input: "{\"num1\":999999,\"num2\":1000000}" },
    { label: "Long run: 5000 numbers", input: "{\"num1\":640544,\"num2\":645543}" },
  ],
}

const renderVisual = ({ run, step }) => <>
    {(() => { const ds = String(step.bound); return <IndexedSequence label="Digits of the current bound" length={ds.length}
      valueAt={i => ds[i]} active={-1} roleAt={() => 'bound digit'} /> })()}
    <output aria-label="Bound">{`Current bound: ${step.bound}. Range [${run.input.num1}, ${run.input.num2}]`}</output>
    <output aria-label="Value">{`Prefix waviness for this bound: ${step.value}`}</output>
  </>

const renderReasoning = () => <>
    <p>Summing the waviness of every number up to a bound is a digit DP over position, the previous digit, the last step direction, whether the number is still tight to the bound, and whether it has started.</p>
    <p>A turn at the previous digit adds one for every completion that follows it, so each state carries both a count and a total.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function TotalWavinessLarge() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
