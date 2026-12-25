import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases, examples } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  question: "Decide whether an array can be split into groups of consecutive numbers of a given size.",
  approaches: [
    { name: "Greedy smallest-first", intuition: "Always start a group at the smallest remaining value and take the next consecutive values.", time: "O(n log n)", space: "O(n)" },
  ],
  number: '1296', phases, parse: parseInput, build: buildTrace, code, python, examples,
  inputLabel: 'Object with nums and k (JSON)',
  url: 'https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/',
  complexity: 'O(n log n) time for the sort and O(n) extra space for the counts, with a run check of k steps per distinct value.',
}

export default function ConsecutiveSetsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ step }) => {
    const s = step.snapshot
    return <>
      <IndexedSequence label="Sorted values" length={s.sorted.length} valueAt={i => s.sorted[i]}
        active={-1}
        roleAt={i => (s.groupStart !== null && s.sorted[i] === s.groupStart ? 'l' : (s.groupEnd !== null && s.sorted[i] === s.groupEnd ? 'r' : ''))} />
      <p>{s.groupStart === null ? 'No run is open yet.' : `Run under test: ${s.groupStart} to ${s.groupEnd}. l marks the first value and r marks the last.`}</p>
      <RecordStateTable label="Copies left for each value" columns={['value', 'count']} rows={s.remaining}
        activeRow={s.remaining.findIndex(r => r.value === s.current)} />
    </>
  }} renderReasoning={({ step }) => <>
    <p><strong>Greedy from the smallest:</strong> the smallest remaining value must begin a run, so every copy of it is placed into runs of length k starting at it.</p>
    <p>{step.message}</p>
  </>} />
}
