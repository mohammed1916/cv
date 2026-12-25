import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/binary-tree-upside-down.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import BinaryTreeUpsideDownScene from './BinaryTreeUpsideDownScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '156',
  parse: parseInput,
  build: values => assertWorkspaceRun(algorithm, buildTrace(values)),
  inputLabel: 'Tree in level order as a JSON array (null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n) because each node is turned once. Extra space is O(1) for the pointers.',
  question: 'Turn a binary tree upside down so that the original left child becomes the root, and return the new root.',
  approaches: [
    { name: 'Iterative pointer rotation', intuition: 'Walk down the left spine and rewire each node to its previous node, saving the right child before overwriting it.', time: 'O(n)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <BinaryTreeUpsideDownScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function BinaryTreeUpsideDownVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Walking up the left spine and rewiring each node moves the old right children to the left side and turns the leftmost node into the new root."}</p></>} />
}
