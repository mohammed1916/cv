import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { phases, parseInput, buildTrace, code, python } from './algorithm'
import { Sequence } from './SeqKit'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Two arrays (JSON object with arr1 and arr2)',
  url: 'https://leetcode.com/problems/relative-sort-array/',
  complexity: 'O(n + m) time for counting and placing, where m is the largest value (30 here).',
  question: "Sort one array so that its values follow the order of a second array, with remaining values in ascending order at the end.",
  approaches: [
    { name: "Counting placement", intuition: "Count occurrences, write the listed values in their order, then append leftovers sorted.", time: "O(n + m)", space: "O(m)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"arr1":[4,2,9,2,7,4,1],"arr2":[2,4,1]}' },
    { label: 'Every value listed', input: '{"arr1":[5,5,5],"arr2":[5]}' },
    { label: 'One listed', input: '{"arr1":[8,3,6],"arr2":[3]}' },
    { label: 'Single value', input: '{"arr1":[7],"arr2":[7]}' },
    { label: 'Sorted subset with repeats', input: '{"arr1":[30,0,30,15],"arr2":[0,15,30]}' },
    { label: 'Long run: 30 values, 8 listed', input: '{"arr1":[14,1,22,2,27,13,21,29,8,20,20,1,24,9,6,28,5,24,15,26,14,1,26,3,25,9,3,25,14,27],"arr2":[14,1,22,2,27,13,21,29]}' },
  ],
}

export default function RelativeSort() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ step }) => {
      const s = step.snapshot
      const pick = s.current === null || s.current === undefined ? -1 : s.listed.indexOf(s.current)
      const counts = s.counts
      const activeRow = counts.findIndex(c => c.value === s.current)
      return <div style={{ display: 'grid', gap: 12 }}>
        <Sequence label="arr2: the listed order" values={s.listed} pointers={pick >= 0 ? { pick } : {}} />
        <RecordStateTable label="Remaining counts in arr1" columns={['value', 'count']} rows={counts} activeRow={activeRow} />
        <Sequence label="Result so far" values={s.result.length ? s.result : ['-']} marks={Object.fromEntries(s.result.map((_, i) => [i, 'written']))} />
        <output aria-label="Result">{step.message}</output>
      </div>
    }}
    renderReasoning={() => <p>Count every value of arr1, then walk arr2 in order and write each listed value as many times as it was counted. Values not in arr2 go last, in ascending order.</p>} />
}
