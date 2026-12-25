import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/binary-tree-postorder-traversal.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TreePostorderScene from './TreePostorderScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '145',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree in level order (JSON array, null for missing children)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n): each node is pushed and popped once on each stack. Space is O(n) across the two stacks in the worst case.',
  intuition: 'We pop a node, record it, push its children, and repeat until stack 1 is empty. Stack 2 then reverses the order.',
  question: 'Given the root of a binary tree, return the values of its nodes in postorder: the left subtree, then the right subtree, then the node. Use iteration instead of recursion.',
  approaches: [
    { name: 'Two stacks', intuition: 'The first stack walks the tree, and the second collects nodes so that popping it yields left, right, node order.', time: 'O(n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <TreePostorderScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function BinaryTreePostorderVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

