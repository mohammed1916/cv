import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Start at the root. It has no parent and no grandparent.' },
    { id: 'visit', label: 'Visit', description: 'Look at the grandparent before deciding whether to count this node.' },
    { id: 'add', label: 'Count', description: 'The grandparent is even, so this node value joins the total.' },
    { id: 'skip', label: 'Skip', description: 'The grandparent is odd or missing, so this node is not counted.' },
    { id: 'done', label: 'Complete', description: 'Report the total of the counted values.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with values: level-order array (null = missing)',
  url: 'https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/',
  complexity: 'O(n) time and O(h) stack space. The visualization caps input at 15 entries.',
  question: "Add the values of nodes whose grandparent has an even value.",
  approaches: [
    { name: "Depth-first with parent links", intuition: "Carry the parent and grandparent values down the recursion and add matching nodes.", time: "O(n)", space: "O(h)" },
    { name: "Breadth-first with level state", intuition: "Queue each node with its parent and grandparent values and add as you go.", time: "O(n)", space: "O(w)" },
  ],
  examples: [
    { label: "Even grandparents", input: "{\"values\":[4,2,7,1,3,null,9,5,6]}" },
    { label: "Odd grandparents", input: "{\"values\":[3,5,8,9,1,null,4]}" },
    { label: "Full three levels, all 100", input: "{\"values\":[100,100,100,100,100,100,100]}" },
    { label: "Long run: fifteen entries", input: "{\"values\":[10,20,31,6,7,null,12,null,null,5,14,null,null,9,8]}" },
  ],
}

export default function SumEvenGrandparent() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const roles = {}
    for (const id of step.counted) roles[id] = 'match'
    if (step.node !== null) roles[step.node] = 'active'
    return <>
      <BinaryTreeLane title="Tree (values)" root={run.root} roles={roles} />
      <output aria-label="Running total">{`Total so far: ${step.total}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>A node counts when its grandparent has an even value, so the walk carries the parent and grandparent values down each branch.</p>
    <p>Each node is visited once, so the whole tree is handled in one depth-first pass.</p>
  </>} />
}
