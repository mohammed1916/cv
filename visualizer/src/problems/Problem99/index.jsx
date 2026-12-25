import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/local--99.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RecoverBSTScene from './RecoverBSTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '99',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order array with null for missing children (at most 31 entries)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Time is O(n) for one in-order walk. Space is O(h) for the stack, where h is the tree height (the walk is iterative).',
  question: 'A binary search tree has exactly two node values swapped by mistake. Restore the tree without changing its shape.',
  intuition: 'We walk the tree in sorted order and repeat the compare step until every neighbouring pair is checked. The two swapped values show up as out-of-order pairs.',
  approaches: [
    { name: 'Iterative in-order walk', intuition: 'In-order values of a valid BST are increasing. The first and last out-of-order nodes are the two swapped nodes, so swap their values.', time: 'O(n)', space: 'O(h)' },
    { name: 'Morris traversal', intuition: 'The same in-order walk with threaded links, so the extra stack is O(1). It is not shown here.', time: 'O(n)', space: 'O(1)' },
  ],
};

const renderVisual = ({ run, step }) => <RecoverBSTScene run={run} step={step} />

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

function RecoverBSTVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default RecoverBSTVisualizer;
