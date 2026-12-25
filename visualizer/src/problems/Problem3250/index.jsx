import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'First value', description: 'Any value of arr1 from 0 to nums[0] starts a pair.' },
    { id: 'cell', label: 'Next value', description: 'Count the earlier values of arr1 that keep both sequences monotonic.' },
    { id: 'done', label: 'Complete', description: 'Add the ways for every value at the last index.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON array of integers)',
  url: 'https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/',
  complexity: 'O(n * V^2) time for this trace and O(n * V) space; the Python version uses prefix sums for O(n * V). The visualization caps nums at 6 values from 0 to 6.',
  question: "Count pairs of arrays where one part is non-decreasing, the other is non-increasing, and the two parts add to each nums value.",
  approaches: [
    { name: "Dynamic programming over the previous value", intuition: "For each position, try every possible value of the non-decreasing part and sum the ways that stay within the allowed bounds.", time: "O(n * V^2)", space: "O(n * V)" },
    { name: "Prefix sums over values", intuition: "Replace the inner loop with a running prefix sum of the ways for earlier values.", time: "O(n * V)", space: "O(V)" },
  ],
  examples: [
    { label: 'Dip then rise', input: '{"nums":[3,1,4,4]}' },
    { label: 'Flat run', input: '{"nums":[6,6,6]}' },
    { label: 'Single value', input: '{"nums":[4]}' },
    { label: 'Zeros only', input: '{"nums":[0,0,0,0]}' },
    { label: 'Longest allowed input', input: '{"nums":[1,6,2,5,3,4]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.cell ? step.cell[0] : -1} />
    <DPTable title="Ways by index (rows) and arr1 value (columns)" values={step.table}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
    <output aria-label="Result">{step.phase === 'done' ? `Answer: ${run.result}` : `Index ${step.cell ? step.cell[0] : 0} of ${run.input.nums.length - 1}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MonotonicPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>arr1 must not decrease, and arr2 = nums - arr1 must not increase. Together these say the next arr1 value is at least the previous one plus any rise in nums.</p>
    <p>Each cell adds up the ways for every earlier value that is small enough, which is a prefix of the previous row.</p>
  </>} />
}
