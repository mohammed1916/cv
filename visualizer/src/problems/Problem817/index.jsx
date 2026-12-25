import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import LinkedListLane from '../../components/shared/LinkedListLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Build the value set.' },
    { id: 'open', label: 'Open component', description: 'A set node follows a non-set node.' },
    { id: 'extend', label: 'Extend', description: 'A set node continues the run.' },
    { id: 'close', label: 'Close', description: 'A non-set node ends the run.' },
    { id: 'done', label: 'Complete', description: 'Return the component count.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Object {head, nums} (JSON)',
  url: 'https://leetcode.com/problems/linked-list-components/',
  complexity: 'O(n + m) time and O(m) space for the set.',
  question: "Given a linked list with unique values and a subset G, count the maximal runs of consecutive list nodes whose values are in G.",
  intuition: "We walk the list once and repeat for each node. A run begins at a node in the subset whose predecessor is not, so counting those starts counts the runs.",
  approaches: [
    { name: "Count run ends", intuition: "Count the nodes in G whose next node is not in G (or is missing), using a set for membership.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two separate blocks', input: '{"head":[4,7,2,9,5],"nums":[7,5]}' },
    { label: 'Whole list selected', input: '{"head":[1,6,3,8],"nums":[1,3,6,8]}' },
    { label: 'Alternating', input: '{"head":[5,6,7,8,9,10],"nums":[5,7,9]}' },
    { label: 'Single node removed', input: '{"head":[7],"nums":[7]}' },
    { label: 'Remove the whole list', input: '{"head":[1,2,3],"nums":[1,2,3]}' },
    { label: 'Largest list (20 nodes)', input: '{"head":[0,5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95],"nums":[5,15,25,35,45,55,65,75,85,95]}' },
    { label: 'Long run: 20 nodes, 10 removed', input: '{"head":[72,14,79,8,51,38,32,48,35,69,22,75,23,49,1,65,98,0,91,20],"nums":[72,79,51,32,35,22,23,1,98,91]}' },
  ],
}
const roleOf = mark => (mark === 'start' || mark === 'inside' ? 'match' : mark === 'gap' ? 'removed' : '')
export default function LinkedListComponents() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const nodes = run.input.head.map((value, i) => ({ id: i, value }))
    const roles = {}
    step.marks.forEach((m, i) => { if (roleOf(m)) roles[i] = roleOf(m) })
    if (step.index >= 0) roles[step.index] = 'active'
    return <>
      <LinkedListLane title="List (green = in nums, grey = not in nums)" nodes={nodes} roles={roles} pointers={step.index >= 0 ? [{ id: step.index, label: 'cur' }] : []} />
      <output aria-label="Component count">Components: {step.count}; in a run: {step.inRun ? 'yes' : 'no'}; nums = [{run.input.nums.join(', ')}]</output>
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why count run starts:</strong> every component has exactly one first node, the one in nums whose predecessor is missing or not in nums. One pass with a boolean is enough.</p>
  </>} />
}
