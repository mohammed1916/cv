import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import LinkedListLane from '../../components/shared/LinkedListLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'prefix', label: 'Running sums', description: 'Add up the values from the head to each node.' },
    { id: 'skip', label: 'Cut run', description: 'Two equal running sums bound a run that sums to zero.' },
    { id: 'keep', label: 'Keep node', description: 'This node is not part of a zero-sum run.' },
    { id: 'done', label: 'Complete', description: 'Report the values that remain.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a head array of values (JSON)',
  url: 'https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/',
  complexity: 'O(n) time and O(n) space with a hash map of running sums.',
  question: "Remove every run of consecutive nodes in a linked list whose values sum to zero, repeating until none remain.",
  intuition: "We keep a running total and cut out each stretch between two equal totals, and we repeat until the pointer reaches the end of the list.",
  approaches: [
    { name: "Prefix sums in a map", intuition: "Record the last node for each running sum, and skip the nodes between equal prefix sums.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"head":[1,2,-3,3,1]}' },
    { label: 'Example 2', input: '{"head":[1,2,3,-3,4]}' },
    { label: 'Single zero node', input: '{"head":[0]}' },
    { label: 'Single extreme node', input: '{"head":[-5]}' },
    { label: 'Equal values', input: '{"head":[2,2,2,2]}' },
    { label: 'Long run: 12 nodes', input: '{"head":[2,-2,-5,-4,4,-3,5,0,1,-1,-2,-2]}' },
  ],
}

export default function ZeroSumNodes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const nodes = run.input.head.map((value, id) => ({ id, value }))
    const roles = {}
    nodes.forEach(node => { roles[node.id] = step.removed[node.id] ? 'removed' : 'kept' })
    return <LinkedListLane title="Linked list" nodes={nodes} roles={roles} pointers={step.k < nodes.length ? [{ label: 'k', id: step.k }] : []} />
  }} renderReasoning={() => <>
    <p>If two prefix sums are equal, the nodes between them sum to zero and can be removed together.</p>
    <p>Jumping to the last node with the same prefix sum removes the longest such run in one step.</p>
  </>} />
}
