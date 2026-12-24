import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare to measure subtrees.' },
    { id: 'height', label: 'Subtree heights', description: 'Measure each subtree from the bottom up.' },
    { id: 'answer', label: 'Answers', description: 'Work out the height left after removing each node, from the top down.' },
    { id: 'query', label: 'Queries', description: 'Read the answer for each queried subtree.' },
    { id: 'done', label: 'Complete', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root (level order, distinct values 1 to n) and queries (JSON)',
  url: 'https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/',
  complexity: 'O(n) time for all queries after one pass. The visualization caps the tree at 15 nodes.',
  question: "For each query that removes a subtree, report the height of the tree that remains.",
  approaches: [
    { name: "Best depth per level", intuition: "Record the two deepest branches through each node, so the height after removing a node is found from the other branch at its level.", time: "O(n) for all queries", space: "O(n)" },
  ],
  examples: [
    { label: 'Five nodes', input: '{"root":[1,2,3,4,5],"queries":[2,4,3,1]}' },
    { label: 'Chain', input: '{"root":[1,null,2,null,3],"queries":[2,3]}' },
    { label: 'Single node', input: '{"root":[1],"queries":[1]}' },
    { label: 'Repeated query', input: '{"root":[2,1,3],"queries":[3,3,3]}' },
    { label: 'Largest complete tree', input: '{"root":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],"queries":[15,1,8]}' },
    { label: 'Long run: 15 nodes', input: '{"root":[11,2,6,3,12,4,1,15,10,7,9,5,13,8,14],"queries":[3,3,10,4,10,15,5,14,6,2,13,12,6,4,11]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
  const roles = {}
  step.removed.forEach(id => { roles[id] = 'pruned' })
  if (step.node !== null) roles[step.node] = 'active'
  return <>
    <BinaryTreeLane title="Tree with answers" root={run.root} roles={roles} tags={step.tags} />
    <output aria-label="Answers so far">{step.result ? `Answers so far: [${step.result.join(', ')}]` : step.message}</output>
    <p>{step.message}</p>
  </>
}

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SubtreeRemovalHeight() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Removing a subtree leaves the rest of the tree, and its height is the larger of two parts: the height above the removed node's parent, and the deepest path through the parent that avoids the removed child.</p>
    <p>Filling these answers from the top down reuses the answer of each parent, so every query is one lookup.</p>
  </>} />
}
