import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import FlipTreeView from './FlipTreeView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'leaf', label: 'Leaf', description: 'A leaf bit costs nothing to keep and one flip to change.' },
    { id: 'combine', label: 'Combine', description: 'Merge the children costs under this operator.' },
    { id: 'done', label: 'Result', description: 'Pick the cost for the requested root value.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with root and result. Nodes: {"val":0|1} leaves, {"val":2|3|4,"left","right"} OR/AND/XOR, {"val":5,"left"} NOT; result true or false',
  url: 'https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/',
  complexity: 'O(n) time and O(h) recursion space for n nodes and height h, computing a pair of costs per node. Operator codes follow this draft (2 OR, 3 AND, 4 XOR, 5 NOT); the visualization caps the tree at 15 nodes.',
  question: "Given a binary tree of boolean operations, find the fewest leaf flips needed to make the root evaluate to a target value.",
  approaches: [
    { name: "Post-order cost pairs", intuition: "For each node compute the cost to make it true and the cost to make it false, combining children with its operator.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Mixed tree', input: '{"root":{"val":3,"left":{"val":2,"left":{"val":1},"right":{"val":0}},"right":{"val":4,"left":{"val":1},"right":{"val":1}}},"result":false}' },
    { label: 'Negated leaf', input: '{"root":{"val":5,"left":{"val":0}},"result":true}' },
    { label: 'Xor chain', input: '{"root":{"val":4,"left":{"val":1},"right":{"val":4,"left":{"val":0},"right":{"val":1}}},"result":true}' },
    { label: 'Single true leaf', input: '{"root":{"val":1},"result":true}' },
    { label: 'Leaf already matches', input: '{"root":{"val":0},"result":false}' },
    { label: 'Two NOT nodes over a false leaf', input: '{"root":{"val":5,"left":{"val":5,"left":{"val":0}}},"result":true}' },
    { label: 'Largest tree, 15 nodes', input: '{"root":{"val":2,"left":{"val":3,"left":{"val":4,"left":{"val":1},"right":{"val":0}},"right":{"val":2,"left":{"val":0},"right":{"val":1}}},"right":{"val":4,"left":{"val":3,"left":{"val":1},"right":{"val":1}},"right":{"val":2,"left":{"val":1},"right":{"val":0}}}},"result":false}' },
    { label: 'Long run: random 15-node tree', input: '{"root":{"val":2,"left":{"val":2,"left":{"val":3,"left":{"val":0},"right":{"val":1}},"right":{"val":2,"left":{"val":0},"right":{"val":1}}},"right":{"val":2,"left":{"val":3,"left":{"val":0},"right":{"val":1}},"right":{"val":2,"left":{"val":0},"right":{"val":0}}}},"result":true}' },
  ],
}

const renderVisualStep = ({ run, step }) => <FlipTreeView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MinimumFlipsInBinaryTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisualStep}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Each node keeps two costs: the flips needed to make it false and to make it true. Operators combine their children's pairs, and NOT swaps them.</p>
    </>} />
}
