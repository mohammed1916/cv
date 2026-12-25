import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the root level and an empty heap.' },
    { id: 'sum', label: 'Sum level', description: 'Add up the values on the current level.' },
    { id: 'push', label: 'Push', description: 'Push the level sum onto the heap.' },
    { id: 'pop', label: 'Trim', description: 'Remove the smallest sum when more than k are kept.' },
    { id: 'done', label: 'Complete', description: 'Report the kth largest level sum, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root (level-order array) and k (JSON)',
  url: 'https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/',
  complexity: 'O(n log k) time for n nodes. The visualization caps the tree at 15 entries.',
  question: "Find the kth largest level sum of a binary tree.",
  approaches: [
    { name: "Level sums with a size-k min heap", intuition: "Sum each level, keep the k largest sums in a min heap, and read the top.", time: "O(n log k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Negative values, k two', input: '{"root":[4,-2,9,null,-7,3,null,-5],"k":2}' },
    { label: 'Too few levels', input: '{"root":[1,2,null,3],"k":4}' },
    { label: 'Single node', input: '{"root":[1],"k":1}' },
    { label: 'Equal values', input: '{"root":[3,3,3],"k":2}' },
    { label: 'Largest values, full tree', input: '{"root":[20,-20,20,-20,20,-20,20,-20,20,-20,20,-20,20,-20,20],"k":15}' },
    { label: 'Long run: fifteen entries with gaps', input: '{"root":[5,8,9,null,1,3,null,4,null,null,null,7,null,null,6],"k":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    for (const id of step.nodeIds) roles[id] = 'active'
    return <>
      <BinaryTreeLane title="Tree (level sums)" root={run.root} roles={roles} />
      <IndexedSequence label="Level sums so far" length={step.sums.length} valueAt={i => step.sums[i]} active={step.sums.length - 1} />
      <output aria-label="Heap">{`Heap: [${step.heap.join(', ')}]`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KthLargestLevelSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each level of the tree is summed in turn. The heap keeps the k largest sums seen so far, and its top is the smallest of those.</p>
    <p>When every level is done, the top of the heap is the kth largest sum. If the tree has fewer than k levels, the answer is -1.</p>
  </>} />
}
