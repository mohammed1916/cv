import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3974,
  phases: [
    { id: 'start', label: 'Sort', description: 'Order the values from largest to smallest.' },
    { id: 'step', label: 'Pair', description: 'The next largest value takes the next largest factor, or 1 once the multiplier runs out.' },
    { id: 'done', label: 'Return', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"nums": [...], "k": k, "mul": mul}',
  url: 'https://leetcode.doocs.org/en/lc/3974/',
  complexity: 'O(n log n) time for sorting, and O(1) extra space beyond the sorted copy. The visualization caps nums at 8 entries.',
  question: "Choose k elements and pair them with multipliers to maximise the total.",
  approaches: [
    { name: "Sort and pair largest with largest", intuition: "Sort the values and the multipliers, then pair the largest with the largest.", time: "O(n log n)", space: "O(1) beyond the sorted copy" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[6,1,2,9],"k":3,"mul":2}' },
    { label: 'Example 2', input: '{"nums":[3,7,5,2],"k":2,"mul":4}' },
    { label: "Single value", input: '{"nums":[5],"k":1,"mul":3}' },
    { label: "Equal values", input: '{"nums":[4,4,4,4],"k":2,"mul":4}' },
    { label: "Largest values and multiplier", input: '{"nums":[20,20,20,20,20,20,20,20],"k":8,"mul":20}' },
    { label: "Long run: 8 values", input: '{"nums":[16,15,18,16,19,1,6,9],"k":5,"mul":7}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Input values" length={run.input.nums.length} valueAt={j => run.input.nums[j]} active={-1} />
    <output aria-label="Current step">{`Multiplier for this step: ${step.factor ?? '-'}. Total: ${step.total}. ${step.message}`}</output>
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

export default function MaximumTotalSumKSelected() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Every chosen element is either added or multiplied by the current multiplier, so a larger value should meet a larger factor.</p>
    <p>The factors fall by one per step and are never below 1 when used, so the best plan takes the k largest values in sorted order.</p>
  </>} />
}
