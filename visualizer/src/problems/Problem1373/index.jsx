import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best sum to zero.' },
    { id: 'bst', label: 'Valid BST', description: 'Both children are BSTs and this value fits between them.' },
    { id: 'reject', label: 'Not a BST', description: 'This subtree cannot be a BST, so it contributes nothing.' },
    { id: 'done', label: 'Complete', description: 'Report the largest BST sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a level-order tree, for example {"tree":[1,4,3]}',
  url: 'https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/',
  complexity: 'O(n) time and O(h) stack space. The visualization caps input at 15 nodes.',
  question: "Find the largest sum of a subtree that is a valid binary search tree.",
  approaches: [
    { name: "Post-order with bounds", intuition: "Each subtree reports its minimum, maximum and sum, and is valid if its children are.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Mixed tree, best subtree sum 14', input: '{"tree":[10,5,15,1,8,null,7]}' },
    { label: 'Whole tree is a search tree', input: '{"tree":[6,2,9]}' },
    { label: "Single node", input: "{\"tree\":[7]}" },
    { label: "Negative sums give zero", input: "{\"tree\":[-5,-9,-2]}" },
    { label: "Extremes at both limits", input: "{\"tree\":[0,-40,40,-40,null,-30,40]}" },
    { label: "Long run: 15 entries with gaps", input: "{\"tree\":[0,34,-5,null,null,38,21,28,0,40,null,-25,-16,17,null]}" },
  ],
}

export default function MaximumSumBst() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const roles = {}
    Object.entries(step.marks).forEach(([id, label]) => { roles[id] = label.startsWith('BST') ? 'visited' : 'pruned' })
    if (step.node !== null) roles[step.node] = 'active'
    return <>
      <BinaryTreeLane title="Tree" root={run.root} roles={roles} tags={step.marks} />
      <output aria-label="Best">{`Best BST sum: ${step.best}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>Each subtree reports whether it is a BST, its smallest and largest values, and its sum. A node joins its children only when the left maximum and right minimum surround its value.</p>
    <p>Reporting an empty subtree as a BST with sum 0 lets leaves and one-sided nodes use the same rule.</p>
  </>} />
}
