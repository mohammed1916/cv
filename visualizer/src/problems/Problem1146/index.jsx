import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OperationLog from '../../components/shared/OperationLog'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Every index holds zero and no snapshot exists yet.' },
    { id: 'set', label: 'Set', description: 'Record the value under the snapshot that will be taken next.' },
    { id: 'snap', label: 'Snapshot', description: 'Return the new snapshot id and move to the next id.' },
    { id: 'get', label: 'Get', description: 'Find the newest entry no later than the requested snapshot.' },
    { id: 'done', label: 'Complete', description: 'Return every value produced by snap and get.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"length": n, "ops": [["set", i, v], ["snap"], ["get", i, id]]}',
  url: 'https://leetcode.com/problems/snapshot-array/',
  complexity: 'Each set or snapshot is constant time; each get is a binary search over that index history. The visualization caps input at 6 indices and 16 operations.',
  question: "Support set, snapshot and get operations on an array, where get reads the value at an earlier snapshot.",
  intuition: "Give each index its own timeline of (snapshot, value) pairs. To read an old snapshot, find the newest pair that is not later than it.",
  approaches: [
    { name: "Per-index history with binary search", intuition: "Store each index's (snapshot, value) history; read the latest entry at or before the requested snapshot.", time: "O(log s) per get", space: "O(total writes)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"length":3,"ops":[["set",0,5],["snap"],["set",0,6],["get",0,0]]}' },
    { label: 'Example 2', input: '{"length":2,"ops":[["snap"],["set",1,7],["snap"],["get",1,0],["get",1,1]]}' },
    { label: 'Single cell snapshot', input: '{"length":1,"ops":[["set",0,4],["snap"],["set",0,9],["get",0,0]]}' },
    { label: 'Equal values in two snapshots', input: '{"length":2,"ops":[["set",1,7],["snap"],["set",1,7],["snap"],["get",1,0],["get",1,1]]}' },
    { label: 'Boundary values 0 and 50', input: '{"length":2,"ops":[["set",0,50],["snap"],["set",0,0],["snap"],["get",0,0],["get",0,1]]}' },
    { label: 'Long run: 16 operations', input: '{"length":6,"ops":[["snap"],["set",1,21],["set",2,29],["set",4,27],["get",0,0],["snap"],["get",3,0],["set",5,6],["set",5,17],["snap"],["set",2,46],["get",1,0],["snap"],["snap"],["snap"],["get",2,5]]}' },
  ],
}

export default function SnapshotArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Current array" length={run.input.length} valueAt={i => step.current[i]} />
    <OperationLog title="Operations" ops={run.log} current={step.op ?? -1} />
  </>} renderReasoning={() => <>
    <p>Each index keeps only the values it had when a change happened, tagged with the snapshot that would first see it.</p>
    <p>A get looks for the newest tag no later than the requested snapshot, which a binary search finds without copying the array.</p>
  </>} />
}
