import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Begin at the root of the existing maximum tree.' },
    { id: 'descend', label: 'Compare', description: 'val is not larger here, so it belongs to the right.' },
    { id: 'wrap', label: 'New root', description: 'val is larger, so it becomes the root of this subtree.' },
    { id: 'attach', label: 'New leaf', description: 'An empty spot takes val as a leaf.' },
    { id: 'relink', label: 'Relink', description: 'The right child returned by the recursion is attached.' },
    { id: 'done', label: 'Complete', description: 'Serialize the new maximum tree.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr (maximum tree, level order) and val (JSON)',
  url: 'https://leetcode.com/problems/maximum-binary-tree-ii/',
  complexity: 'O(h) time, where h is the height of the tree. Only the right spine is walked. The visualization caps the tree at 12 entries.',
  intuition: 'We walk down the right spine of the maximum tree and repeat one comparison per node until val either becomes a new root or finds an empty spot.',
  question: "Insert a value into a maximum binary tree built from an earlier array, where the new value is appended as the last element of that array.",
  approaches: [
    { name: "Walk the right spine", intuition: "The new value either becomes the root or is inserted on the right spine, pushing the smaller subtree down.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"arr":[4,1,3,null,null,2],"val":5}' },
    { label: 'Example 2', input: '{"arr":[5,2,4,null,1],"val":3}' },
    { label: 'Smallest', input: '{"arr":[5],"val":3}' },
    { label: 'Value becomes the new root', input: '{"arr":[3,1,2],"val":4}' },
    { label: 'Insert between two existing values', input: '{"arr":[100,1,99,null,null,50,98],"val":97}' },
    { label: 'Long run: 12 nodes', input: '{"arr":[100,76,73,70,63,53,51,30,28,25,9,4],"val":48}' },
  ],
}

export default function MaximumBinaryTreeII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const roles = {}
    if (step.node !== null) roles[step.node] = step.node === step.newId ? 'match' : 'active'
    const tags = step.node === step.newId ? { [step.newId]: 'new' } : {}
    return <>
      <BinaryTreeLane title={step.phase === 'done' ? 'Maximum tree of arr + val' : 'Tree being built'} root={step.tree} roles={roles} tags={tags} />
      <output aria-label="Insertion">{`Inserting ${run.input.val} after ${run.input.arr.length} tree entries`}</output>
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why only the right spine changes:</strong> val is the last element of the new array. Nodes larger than val keep their place, and the first node smaller than val becomes the left child of val.</p>
  </>} />
}
