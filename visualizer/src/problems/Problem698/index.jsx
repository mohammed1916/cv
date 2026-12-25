import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Target', description: 'Each bucket must reach total ÷ k.' },
    { id: 'place', label: 'Place a number', description: 'Put the next largest number into a bucket that still has room.' },
    { id: 'undo', label: 'Backtrack', description: 'A dead end takes the number back out and tries another bucket.' },
    { id: 'done', label: 'Answer', description: 'True when every bucket reaches the target.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Numbers and k (JSON object)',
  url: 'https://leetcode.com/problems/partition-to-k-equal-sum-subsets/',
  complexity: 'Exponential in the worst case (about k^n placements), pruned by sorting and skipping equal buckets; practical for the 16-number limit here.',
  intuition: "We do this step and repeat it, placing the next largest number and backtracking on a dead end, until every number is placed or every choice fails.",
  question: "Decide whether an array can be split into k subsets with equal sums.",
  approaches: [
    { name: "Backtracking with bucket filling", intuition: "Fill buckets with the largest numbers first, backtracking when a placement cannot complete the split.", time: "O(k 2^n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three buckets', input: '{"nums":[4,3,2,3,5,2,1],"k":4}' },
    { label: 'Impossible', input: '{"nums":[1,2,3,4],"k":3}' },
    { label: 'Two halves', input: '{"nums":[2,2,2,2,3,3],"k":2}' },
    { label: 'Single number', input: '{"nums":[1],"k":1}' },
    { label: 'Equal values split evenly', input: '{"nums":[5,5,5,5],"k":2}' },
    { label: 'Largest values, 16 numbers', input: '{"nums":[10000,10000,10000,10000,10000,10000,10000,10000,10000,10000,10000,10000,10000,10000,10000,10000],"k":4}' },
    { label: 'Long run: 16 numbers', input: '{"nums":[5066,5898,7460,5053,5776,5240,2076,1149,5910,6809,4973,7365,4630,2539,3788,8493],"k":3}' },
  ],
}

export default function PartitionKSubsets() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Numbers in descending order" length={[...run.input.nums].sort((a, b) => b - a).length} active={step.index ?? -1}
      valueAt={i => [...run.input.nums].sort((a, b) => b - a)[i]} roleAt={i => (i === step.index ? 'placing' : '')} />
    <RecordStateTable label={`Buckets (target ${step.target ?? '…'})`} columns={['bucket', 'sum']}
      rows={step.sums.map((sum, b) => ({ bucket: b + 1, sum }))} activeRow={step.bucket ?? -1} />
    <RecursiveCallTree emptyLabel="No placements yet."
      nodes={run.tree.slice(0, step.treeCount).map(node => ({ ...node, status: step.returnedIds.includes(node.id) ? 'returned' : node.status }))}
      activeNodeId={step.nodeId ?? null}
      getTitle={node => node.choice} getSubtitle={node => node.subtitle} />
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why largest first:</strong> big numbers are the hardest to place, so failing early prunes most of the search.</p>
  </>} />
}
