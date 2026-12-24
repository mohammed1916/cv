import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3971,
  phases: [
    { id: 'start', label: 'Start', description: 'Each index offers its first gain, its value.' },
    { id: 'pick', label: 'Pick', description: 'Take the largest gain, then lower that index’s next gain by its decay.' },
    { id: 'stop', label: 'Stop', description: 'Every remaining gain is zero or negative, so picking more would not help.' },
    { id: 'done', label: 'Return', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"value": [...], "decay": [...], "m": m}',
  url: 'https://leetcode.doocs.org/en/lc/3971/',
  complexity: 'O(m log n) time with a heap, and O(n) extra space. The visualization caps m at 12.',
  question: "Each index's gain shrinks every time it is picked; choose m picks to maximise total value.",
  approaches: [
    { name: "Greedy with a max-heap", intuition: "Repeatedly take the largest current gain while it remains positive.", time: "O(m log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"value":[6,5,4],"decay":[2,1,1],"m":4}' },
    { label: 'Example 2', input: '{"value":[7,2,2],"decay":[3,2,1],"m":2}' },
    { label: "Single item", input: '{"value":[9],"decay":[9],"m":1}' },
    { label: "Equal items", input: '{"value":[5,5,5],"decay":[2,2,2],"m":3}' },
    { label: "Largest values with slow decay", input: '{"value":[9,9,9,9,9,9],"decay":[1,1,1,1,1,1],"m":12}' },
    { label: "Long run: 6 items, m 12", input: '{"value":[7,5,8,6,9,8],"decay":[7,5,5,7,6,5],"m":12}' },
  ],
}

const renderTrace = ({ step }) => <>
    <IndexedSequence label="Current gain per index" length={step.gain.length} valueAt={j => step.gain[j]} active={step.index} />
    <output aria-label="Total">{`Total so far: ${step.total}. ${step.message}`}</output>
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

export default function MaximumTotalValue() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>The gains of one index only fall, so the best m picks are the m largest gains across all indices, taken in order.</p>
    <p>Picking a gain that is zero or negative never helps, so the loop stops there.</p>
  </>} />
}
