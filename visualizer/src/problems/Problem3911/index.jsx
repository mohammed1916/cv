import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3911,
  phases: [
    { id: 'start', label: 'Start', description: 'No query has been answered yet.' },
    { id: 'query', label: 'Query', description: 'Start with the k-th even, as if nothing were removed.' },
    { id: 'scan', label: 'Scan', description: 'Look at each number in the subarray.' },
    { id: 'shift', label: 'Shift', description: 'A removed even lies at or below the answer, so the answer moves up one even.' },
    { id: 'append', label: 'Record', description: 'Store the answer for this query.' },
    { id: 'done', label: 'Return', description: 'All answers are ready.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"nums": [...], "queries": [[l, r, k], ...]}',
  url: 'https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/',
  complexity: 'O(length of each subarray) per query after the sorted input. The visualization caps nums at 8 entries.',
  question: "For a query subarray, find the k-th even integer that has not been removed, starting from the sorted evens.",
  approaches: [
    { name: "Walk past removed evens", intuition: "Start at the k-th even and step forward past each removed even at or below the running answer.", time: "O(subarray length) per query", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Own: four increasing values', input: '{"nums":[2,5,9,14],"queries":[[0,3,2],[1,2,1]]}' },
    { label: 'Own: three values, k 3 and 5', input: '{"nums":[3,6,20],"queries":[[0,2,3],[1,1,5]]}' },
    { label: 'Single value', input: '{"nums":[5],"queries":[[0,0,1]]}' },
    { label: 'Repeated query', input: '{"nums":[1,3,7],"queries":[[0,2,2],[0,2,2]]}' },
    { label: 'Largest values and k', input: '{"nums":[1,20,40,60],"queries":[[0,3,20],[3,3,1]]}' },
    { label: 'Long run: 8 values, 6 queries', input: '{"nums":[3,8,14,22,31,38,47,59],"queries":[[0,7,9],[2,5,4],[1,6,12],[0,4,1],[5,7,20],[3,3,2]]}' },
  ],
}

const renderTrace = ({ run, step }) => {
    return <>
      <IndexedSequence label="nums (strictly increasing)" length={run.input.nums.length} valueAt={j => run.input.nums[j]} active={step.index} />
      <output aria-label="Running answer">{`Running answer: ${step.value ?? '-'}. ${step.message}`}</output>
      <output aria-label="Answers so far">{`Answers: [${step.answers.join(', ')}]`}</output>
    </>
  }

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

export default function KthSmallestRemainingEven() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Without removals the k-th even is 2k. Each removed even that is at or below the running answer pushes the answer up by one even.</p>
    <p>The numbers are sorted, so the removed evens come in increasing order, and a single left-to-right pass is enough.</p>
  </>} />
}
