import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Values', description: 'Look at every value in the array.' },
    { id: 'positive', label: 'Positives', description: 'Every positive value joins the group.' },
    { id: 'pair', label: 'Pairs', description: 'Pair the negatives, largest magnitude first.' },
    { id: 'done', label: 'Complete', description: 'Report the product or the fallback value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with an integer array nums (values -9 to 9)',
  url: 'https://leetcode.com/problems/maximum-strength-of-a-group/',
  complexity: 'O(n log n) time for the sort. The visualization caps the array at twelve values.',
  question: "Given integers, choose a non-empty subset whose product is the maximum possible strength.",
  approaches: [
    { name: "Sort and pick signs", intuition: "Sort the values, pair negatives, and choose the subset with the largest product.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[3,-1,-5,2,5,-9]}' },
    { label: 'Example 2', input: '{"nums":[-4,-5,-4]}' },
    { label: 'Single value', input: '{"nums":[-9]}' },
    { label: 'All equal values', input: '{"nums":[4,4,4,4]}' },
    { label: 'Alternating extremes', input: '{"nums":[-9,9,-9,9,-9,9,-9,9,-9,9,-9,9]}' },
    { label: 'Long run: 12 values', input: '{"nums":[0,-7,6,7,-9,6,6,6,2,-9,7,0]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} roleAt={index => (step.marked.includes(index) ? 'chosen' : '')} />
    <output aria-label="Group">{`Group so far: ${step.marked.map(i => run.input.nums[i]).join(', ') || '(empty)'}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumStrengthGroup() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A product of positives only grows, and an even number of negatives gives a positive product.</p>
    <p>Pair the negatives by largest magnitude first. If nothing positive can be formed, the best single value is the answer.</p>
  </>} />
}
