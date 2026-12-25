import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Groups', description: 'Collect the indices that share each value.' },
    { id: 'group', label: 'Walk group', description: 'Walk a group in order, using running sums of positions.' },
    { id: 'done', label: 'Complete', description: 'Report the distance total for every index.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums: 1 to 12 integers from 0 to 5',
  url: 'https://leetcode.com/problems/sum-of-distances/',
  complexity: 'O(n) time after grouping, plus O(n) space. The visualization caps nums at 12 entries.',
  question: "Given an integer array, for each index return the sum of distances to every other index that holds the same value.",
  approaches: [
    { name: "Group positions by value", intuition: "Collect the indices for each value, then use prefix sums so each index is answered in constant time.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,3,1,1,2]}' },
    { label: 'Example 2', input: '{"nums":[0,5,3]}' },
    { label: 'Single zero', input: '{"nums":[0]}' },
    { label: 'Equal values', input: '{"nums":[3,3,3]}' },
    { label: 'Alternating limit values', input: '{"nums":[5,0,5,0,5,0,5,0,5,0,5,0]}' },
    { label: 'Long run: twelve values', input: '{"nums":[4,1,2,5,0,5,2,3,2,1,2,1]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => step.group.includes(index) ? 'same value' : ''} />
    <output aria-label="Answer so far">{`Answer so far: ${step.answer.join(', ')}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SumOfDistances() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Only indices holding the same value add to each other’s distance, so the work is done inside each group.</p>
    <p>Within a sorted group, the distances to the left and right are running sums of positions, so each index needs only constant work.</p>
  </>} />
}
