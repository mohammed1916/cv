import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, phases, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON array of integers)',
  complexity: 'O(n log n) time for the sort and O(n) extra space. The visualization caps input at 12 values.',
  question: "For each number, count how many values in the array are smaller.",
  approaches: [
    { name: "Sort then rank", intuition: "Sort the values and read each value's rank from its first position.", time: "O(n log n)", space: "O(n)" },
    { name: "Counting buckets", intuition: "Count each value in a fixed-range table and add prefix sums.", time: "O(n)", space: "O(100)" },
  ],
  examples: [
    { label: 'Sample', input: '[8,1,2,2,3]' },
    { label: 'Mixed', input: '[6,5,4,8]' },
    { label: 'All equal', input: '[7,7,7,7]' },
    { label: "Single zero", input: "[0]" },
    { label: "Equal values share a count", input: "[5,5,5]" },
    { label: "Largest values", input: "[100,0,100,0,100,0,100,0,100,0,100,0]" },
    { label: "Long run: 12 items", input: "[77,9,45,19,11,24,71,19,91,100,13,51]" },
  ],
}

export default function SmallerThanCurrent() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />}
    renderVisual={({ step }) => {
      const { nums, ordered, answer, index, value, pointer } = step.snapshot
      return <>
        <IndexedSequence label="Original order" length={nums.length} valueAt={i => nums[i]} active={index ?? -1}
          roleAt={i => (i < answer.length ? 'counted' : '')} />
        <IndexedSequence label="Sorted copy" length={ordered.length} valueAt={i => ordered[i]} active={pointer ?? -1}
          roleAt={i => (value !== undefined && ordered[i] < value ? 'smaller' : '')} />
        <RecordStateTable label="Count of smaller values per position" columns={['position', 'value', 'smaller']}
          activeRow={index ?? -1}
          rows={nums.map((v, i) => ({ position: i, value: v, smaller: i < answer.length ? answer[i] : '—' }))} />
        <p>Answer so far: {answer.join(', ') || 'none yet'}</p>
      </>
    }}
    renderReasoning={({ step }) => <p>{step.message}</p>} />
}
