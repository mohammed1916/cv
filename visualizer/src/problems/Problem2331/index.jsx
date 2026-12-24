import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Begin evaluating at the root.' },
    { id: 'leaf', label: 'Leaf', description: 'A leaf is its own boolean value.' },
    { id: 'combine', label: 'Combine', description: 'Apply OR or AND to the values of the two children.' },
    { id: 'done', label: 'Result', description: 'Report the value of the root.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root (level-order full binary tree: leaves 0 or 1, internal 2 for OR or 3 for AND) (JSON)',
  url: 'https://leetcode.com/problems/evaluate-boolean-binary-tree/',
  complexity: 'O(n) time and O(h) stack space for n nodes. The visualization caps the tree at 15 entries.',
  question: "Evaluate a binary tree whose leaves are booleans and whose internal nodes are OR or AND operations.",
  approaches: [
    { name: "Post-order evaluation", intuition: "Evaluate the children first, then apply the node's operator to their results.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Own: AND over OR', input: '{"root":[3,2,1,1,0]}' },
    { label: 'Own: single true leaf', input: '{"root":[1]}' },
    { label: 'Single true leaf', input: '{"root":[1]}' },
    { label: 'AND of two equal leaves', input: '{"root":[3,1,1]}' },
    { label: 'Largest tree, 15 entries', input: '{"root":[2,3,2,3,2,3,2,1,0,1,1,0,1,0,0]}' },
    { label: 'Long run: random 15 entries', input: '{"root":[2,3,3,3,3,3,2,0,0,0,0,0,1,1,0]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    if (step.node !== null) roles[step.node] = 'active'
    const tags = {}
    Object.entries(step.values).forEach(([id, value]) => { tags[id] = value ? 'true' : 'false' })
    return <BinaryTreeLane title="Boolean tree" root={run.display} roles={roles} tags={tags} />
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function EvaluateBooleanTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each node's value depends only on its children, so evaluating the children first (post-order) gives every node its value once.</p>
    <p>OR is true when either child is true and AND needs both, so the root's value is found in one bottom-up pass.</p>
  </>} />
}
