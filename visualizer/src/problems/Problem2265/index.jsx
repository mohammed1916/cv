import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a count of zero.' },
    { id: 'subtree', label: 'Subtree', description: 'Combine the sums and sizes of the children, then compare the floored average.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a level-order tree, for example {"tree":[4,8,5,0,1]}',
  url: 'https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/',
  complexity: 'O(n) time and O(h) stack space. The visualization caps input at 15 nodes.',
  question: "Count the nodes whose value equals the average of the values in their subtree, using integer division.",
  approaches: [
    { name: "Post-order sums and counts", intuition: "Return the subtree sum and size from each child, and compare the average at each node.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Own: lopsided tree', input: '{"tree":[9,3,null,7,2]}' },
    { label: 'Single node', input: '{"tree":[1]}' },
    { label: 'Root with one child', input: '{"tree":[3,1]}' },
    { label: 'Equal values in full tree', input: '{"tree":[5,5,5,5,5,5,5]}' },
    { label: 'Full tree of 15 nodes', input: '{"tree":[50,0,50,0,50,0,50,0,50,0,50,0,50,0,50]}' },
    { label: 'Long run: 15 entries', input: '{"tree":[48,25,42,24,2,22,22,13,22,38,22,28,2,18,30]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    Object.entries(step.marks).forEach(([id, label]) => { roles[id] = label.startsWith('match') ? 'match' : 'visited' })
    if (step.node !== null) roles[step.node] = 'active'
    return <>
      <BinaryTreeLane title="Tree" root={run.root} roles={roles} tags={step.marks} />
      <output aria-label="Count">{`Matching nodes: ${step.count}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SubtreeAverage() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A subtree's sum and size are built from its children, so the average of every subtree is known when its root is reached, without visiting any subtree twice.</p>
    <p>The average is rounded down, so the comparison uses integer division.</p>
  </>} />
}
