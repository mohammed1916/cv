import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Find the most groups whose total size could fit in the uses.' },
    { id: 'probe', label: 'Test groups', description: 'Check whether groups of sizes 1 to k can be filled from the usage limits.' },
    { id: 'done', label: 'Answer', description: 'Report the largest number of groups that can be filled.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with usageLimits (1 to 6 values, 1 to 6) (JSON)',
  url: 'https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/',
  complexity: 'O(log n * n * k) time for this check. The visualization caps the input at 6 numbers.',
  question: "Find the largest number of groups that can be formed with strictly increasing sizes, given usage limits for each item type.",
  approaches: [
    { name: "Binary search on the group count with a feasibility check", intuition: "If k groups of sizes 1 to k are feasible, fewer groups are too; check feasibility greedily from the top size down.", time: "O(log n * n)", space: "O(1)" },
    { name: "Greedy sort of limits", intuition: "Sort the usage limits and build groups of growing size as capacity allows.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"usageLimits":[1,2,5]}' },
    { label: 'Example 2', input: '{"usageLimits":[2,1,2]}' },
    { label: 'Single limit', input: '{"usageLimits":[1]}' },
    { label: 'Equal limits', input: '{"usageLimits":[3,3,3]}' },
    { label: 'Boundary: six limits at 6', input: '{"usageLimits":[6,6,6,6,6,6]}' },
    { label: 'Long run: 6 limits', input: '{"usageLimits":[5,1,5,4,2,4]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <AnswerRangeBar title="Group count search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <IndexedSequence label="Usage limits" length={run.input.usageLimits.length} valueAt={i => run.input.usageLimits[i]} />
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumGroupsIncreasingLength() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Groups must have strictly increasing sizes, so the cheapest plan uses sizes 1, 2, up to k, and a number can join each group at most once.</p>
    <p>Checking the demands from the largest group down against the capacities of the numbers decides whether k groups can be filled, and fewer groups are always possible when more are.</p>
  </>} />
}
