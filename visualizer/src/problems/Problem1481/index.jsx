import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Remove k items so that the number of distinct values left is as small as possible.",
  approaches: [
    { name: "Remove rarest values first", intuition: "Count each value, sort the counts, and delete whole groups from the smallest count up.", time: "O(n log n)", space: "O(n)" },
  ],
  number: '1481', phases, parse: parseInput, build: buildTrace, code, python,
  examples: [
    { label: 'Rare values go first', input: '{"arr":[5,5,5,9,9,4],"k":2}' },
    { label: 'Ties among counts', input: '{"arr":[3,3,6,6,6,8,8],"k":3}' },
    { label: 'Whole groups removed', input: '{"arr":[7,7,8,9,9,9],"k":3}' },
    { label: 'Nothing removed', input: '{"arr":[1,2,3,3],"k":0}' },
    { label: 'Single element', input: '{"arr":[-4],"k":1}' },
    { label: 'Long run: 30 values', input: '{"arr":[2,9,4,4,7,2,9,1,6,4,2,8,1,7,9,4,6,3,2,5,8,1,4,9,6,2,7,3,4,8],"k":12}' },
  ],
  inputLabel: 'Object with arr and k (JSON)',
  url: 'https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/',
  complexity: 'O(n log n) time for the sort of the distinct counts, and O(n) extra space.',
}

const renderVisual = ({ run, step }) => {
    const s = step.snapshot
    const arr = run.input.arr
    const rows = s.counts.map(r => ({ ...r, cheapest: s.sorted ? (s.sorted[0] === r.count ? 'next' : '') : '' }))
    return <>
      <IndexedSequence label="arr" length={arr.length} valueAt={i => arr[i]} active={-1} />
      <RecordStateTable label="Each value and how many copies it has" columns={['value', 'count']} rows={rows} activeRow={-1} />
      <StackLane title="Removals left and distinct values" items={[`removals left ${s.left ?? s.k}`, `distinct values ${s.unique ?? s.counts.length}`]} />
    </>
  }
const renderReasoning = ({ step }) => <>
    <p><strong>Remove whole values:</strong> removing a value means removing all of its copies, so the cheapest values to remove are those with the smallest counts.</p>
    <p>{step.message}</p>
  </>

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

export default function LeastUniqueVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
