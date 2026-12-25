import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/construct-binary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ConstructBTScene from './ConstructBTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '105',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with preorder and inorder arrays (at most 20 values each)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ preorder: example.pre, inorder: example.ino }),
  })),
  complexity: 'Time is O(n²) with the list slices and index lookups used here; O(n) is possible with a value-to-index map and index bounds. Space is O(n) for the tree plus the recursion depth.',
  question: 'Given the preorder and inorder traversals of a binary tree with distinct values, rebuild the tree.',
  intuition: 'We take the first preorder value as the root, split the inorder list around it, and repeat on each side until every slice is empty.',
  approaches: [
    { name: 'Recursive split on the root', intuition: 'The first preorder value is the root. Its position in the inorder list separates the left subtree from the right subtree; recurse on each part.', time: 'O(n²) here', space: 'O(n)' },
  ],
};

const renderVisual = ({ run, step }) => <ConstructBTScene run={run} step={step} />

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

function ConstructBTVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default ConstructBTVisualizer;
