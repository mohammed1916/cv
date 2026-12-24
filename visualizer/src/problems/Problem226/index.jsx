import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/invert-binary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InvertTreeScene from './InvertTreeScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '226',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree in level order as a JSON array (null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n) for n nodes: each node is visited once. Space is O(h) for the recursion depth h, which is O(n) in the worst case.',
  question: 'Mirror a binary tree: every node swaps its left and right subtrees.',
  intuition: 'We swap the two children of a node and repeat this on each child subtree until every node is done. A null node has nothing to swap, so it stops the recursion.',
  approaches: [
    { name: 'Recursive swap', intuition: 'Swap the two children of the current node, then mirror each child subtree. A null node is already mirrored.', time: 'O(n)', space: 'O(h)' },
  ],
}

const renderVisual = ({ run, step }) => <InvertTreeScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function InvertBinaryTreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default InvertBinaryTreeVisualizer;

