import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'The root is at column 0, row 0.' },
    { id: 'visit', label: 'Place a node', description: 'Each child is one column left or right and one row lower.' },
    { id: 'done', label: 'Columns', description: 'Sort each column by row, then value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree (JSON level order)',
  url: 'https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/',
  complexity: 'O(n log n) time for the sort. The visualization caps input at 15 nodes.',
  question: "Group the nodes of a binary tree by column from left to right, sorting each column by depth and then value.",
  intuition: "We record each node's column and row and repeat until the queue is empty, then sort and read the columns.",
  approaches: [
    { name: "Coordinates then sort", intuition: "Record each node's column and depth, then sort by column, depth and value.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Seven-node tree with negatives', input: '[2,-5,4,null,-9,6,null]' },
    { label: 'Ties', input: '[1,2,3,4,6,5,7]' },
    { label: 'Single node', input: '[0]' },
    { label: 'Equal values in every row', input: '[7,7,7,7,7,7,7]' },
    { label: 'Largest tree with extreme values', input: '[100,-100,100,-100,100,-100,100,-100,100,-100,100,-100,100,-100,100]' },
    { label: 'Long run: 15 nodes', input: '[-45,36,-22,66,-93,-94,-38,27,55,-79,4,-89,89,-28,-47]' },
  ],
}

export default function VerticalOrder() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const roles = {}
    if (step.node !== null) roles[step.node] = 'active'
    return <>
      <BinaryTreeLane title="Tree" root={run.root} roles={roles} />
      <output aria-label="Columns">
        {Object.entries(step.columns).map(([col, values]) => `column ${col}: [${values.join(', ')}]`).join('; ') || 'No nodes yet'}
      </output>
    </>
  }} renderReasoning={() => <>
    <p>The column is how far left or right a node sits from the root; the row is its depth. Nodes sharing a column are listed top to bottom, and nodes at the same row and column are ordered by value.</p>
  </>} />
}
