import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2411',
  phases: [
    { id: 'scan', label: 'Scan', description: 'Walk start positions from right to left, updating the nearest index of each bit.' },
    { id: 'done', label: 'Result', description: 'Return the shortest length for each start.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [2, 0, 3, 3, 1]}',
  url: 'https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/',
  complexity: 'O(n * b) time and O(b) extra space for b bits. The visualization uses four bits.',
  question: "For each index, find the smallest subarray starting there whose bitwise OR is the largest possible.",
  approaches: [
    { name: "Last seen bit positions", intuition: "For each bit, track the nearest index that sets it, and the subarray must reach the furthest such index.", time: "O(n * b)", space: "O(b)" },
  ],
  examples: [
    { label: 'Own: six values', input: '{"nums":[0,0,5,3,6,1]}' },
    { label: 'Two', input: '{"nums":[4,2]}' },
    { label: 'Single zero', input: '{"nums":[0]}' },
    { label: 'Repeated values', input: '{"nums":[2,2,2,2]}' },
    { label: 'Largest values, ten entries', input: '{"nums":[15,14,13,12,11,10,9,8,7,6]}' },
    { label: 'Long run: 10 values', input: '{"nums":[12,1,4,1,13,2,3,10,12,11]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const nums = run.input.nums
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.i}
        roleAt={i => (i === step.i ? 'l' : step.r >= 0 && i === step.r ? 'r' : step.i >= 0 && i > step.i && i <= step.r ? 'window' : '')} />
      <table aria-label="Nearest index of each bit">
        <thead><tr>{step.nearest.map((_, b) => <th key={b} scope="col">{`bit ${b}`}</th>)}</tr></thead>
        <tbody><tr>{step.nearest.map((x, b) => <td key={b}>{x}</td>)}</tr></tbody>
      </table>
      <output aria-label="Answers so far">{`answers ${step.answer.join(', ')}`}</output>
      <p role="status">{step.message}</p>
    </>
  }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SmallestMaxOrSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual} renderReasoning={() => <>
    <p>The maximum OR of any subarray starting at i is the OR of everything from i to the end. The shortest subarray that reaches it must extend as far as the last position that supplies each bit.</p>
    <p>Keep, for each bit, the nearest index at or after i that has that bit set. The farthest of these indices gives the answer for i.</p>
  </>} />
}
