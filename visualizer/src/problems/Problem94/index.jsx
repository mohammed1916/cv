import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/local--94.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InorderTraversalScene from './InorderTraversalScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '94',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree as a level-order JSON array (null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Time is O(n): each node is pushed once and popped once. Space is O(h), the height of the tree, for the explicit stack.',
  question: 'Given the root of a binary tree, return the values of its nodes in left, node, right order.',
  approaches: [
    { name: 'Iterative stack', intuition: 'Push every node while going left, then pop one, record it, and continue into its right subtree. The stack holds exactly the ancestors whose turn has not come yet.', time: 'O(n)', space: 'O(h)' },
  ],
}

const renderVisual = ({ run, step }) => <InorderTraversalScene run={run} step={step} />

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

function InorderTraversalVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default InorderTraversalVisualizer;
