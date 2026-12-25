import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/flatten-binary-tree-to-linked-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FlattenTreeScene from './FlattenTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '114',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree in level order (JSON array, null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n): each node is visited once by the outer walk, and each pre search only visits left-subtree nodes that are rewired once. Space is O(n) for the level-order links; the in-place version uses O(1) extra space.',
  question: 'Rewrite a binary tree in place into a single chain that follows the preorder traversal, using the right pointers and clearing every left pointer.',
  intuition: 'We splice one left subtree at a time and repeat it until the cursor runs off the end of the chain.',
  approaches: [
    { name: 'Morris-style splice', intuition: 'For each node with a left child, find the rightmost node of its left subtree, hang the old right subtree there, then move the left subtree to the right side.', time: 'O(n)', space: 'O(1) extra' },
  ],
}

const renderVisual = ({ run, step }) => <FlattenTreeScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function FlattenVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default FlattenVisualizer;
