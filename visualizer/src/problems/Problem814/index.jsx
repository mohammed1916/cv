import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Read the level-order tree.' },
    { id: 'visit', label: 'Descend', description: 'Enter a node before judging its children.' },
    { id: 'prune', label: 'Cut subtree', description: 'Remove a child subtree with no 1.' },
    { id: 'decide', label: 'Keep or drop', description: 'Report whether this subtree contains a 1.' },
    { id: 'done', label: 'Complete', description: 'Return the pruned tree.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Level-order tree (JSON)',
  url: 'https://leetcode.com/problems/binary-tree-pruning/',
  complexity: 'O(n) time and O(h) recursion space.',
  question: "Remove every subtree of a binary tree that contains no node with value 1.",
  intuition: "We prune children first and repeat up the tree until no subtree without a 1 is left.",
  approaches: [
    { name: "Post-order pruning", intuition: "Prune the children first; a node with value 0 and no remaining children is removed.", time: "O(n)", space: "O(h) recursion" },
  ],
  examples: [
    { label: 'Two levels below the root', input: '[1,0,1,null,1,0,null]' },
    { label: 'Left empty, right leaf', input: '[1,null,0]' },
    { label: 'Balanced seven nodes', input: '[0,1,1,null,null,1,0]' },
    { label: 'All zeros', input: '[0,0,0]' },
    { label: 'Single node', input: '[0]' },
    { label: 'Equal values', input: '[1,1,1]' },
    { label: 'Full tree with 31 nodes', input: '[1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0]' },
    { label: 'Long run: random tree with nulls', input: '[0,null,0,0,null,1,1,0,0,null,1,null,1,0,null,1,1,null,1,null,0,1,0,null,null,1,0,null,0,0,null]' },
  ],
}
export default function BinaryTreePruning() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <BinaryTreeLane title="Tree (red = pruned)" root={run.display} roles={step.roles} tags={step.tags} />
    <IndexedSequence label="Current tree (level order)" length={step.treeShape.length} active={-1} valueAt={i => step.treeShape[i] === null ? 'null' : step.treeShape[i]} />
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why post-order:</strong> whether a subtree contains a 1 depends on its children, so the answer flows from the leaves upward, and a child is cut as soon as its subtree reports no 1.</p>
  </>} />
}
