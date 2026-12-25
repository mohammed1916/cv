import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the input tree.' },
    { id: 'collect', label: 'Collect', description: 'The inorder walk gives the values in sorted order.' },
    { id: 'pick', label: 'Pick middle', description: 'The middle value of the current range becomes a root.' },
    { id: 'done', label: 'Complete', description: 'Report the balanced tree in level order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with root (level-order array, a valid BST)',
  url: 'https://leetcode.com/problems/balance-a-binary-search-tree/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 10 nodes.',
  question: "Rebuild a binary search tree so that it is height-balanced with the same values.",
  approaches: [
    { name: "Rebuild from sorted values", intuition: "Read the values in order, then build the tree from the middle outward.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Left-leaning chain of four', input: '{"root":[8,6,null,5,null,4]}' },
    { label: 'Right then left zigzag', input: '{"root":[1,null,3,2]}' },
    { label: "Single node", input: "{\"root\":[1]}" },
    { label: "Ten nodes at the top of the range", input: "{\"root\":[50,40,null,30,45,20,35,42,48,null,null,null,null,null,null,47,49]}" },
    { label: "Long run: ten nodes", input: "{\"root\":[29,4,45,null,27,38,48,23,null,36,null,null,null,12,null,null,null,null,14]}" },
  ],
}

export default function BalanceBst() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <BinaryTreeLane title="Input tree" root={run.root} roles={{}} />
    <IndexedSequence label="Sorted values" length={run.values.length} valueAt={i => run.values[i]} active={step.mid}
      roleAt={i => (step.mid >= 0 && i >= step.low && i <= step.high ? 'range' : '')} />
    <output aria-label="Range">{step.mid >= 0 ? `Range ${step.low} to ${step.high}, root ${run.values[step.mid]}` : 'Sorted values are shown once collected.'}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Choosing the middle of a sorted range as the root keeps the left and right halves within one level of each other.</p>
  </>} />
}
