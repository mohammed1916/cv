import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/count-complete-tree-nodes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountCompleteTreeNodesScene from './CountCompleteTreeNodesScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '222',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Node count (non-negative integer)',
  examples: authoredExamples.map(example => ({
    label: `${example.label} (n=${example.n})`,
    input: String(example.n),
  })),
  complexity: 'Time is O(log² n): at most log n levels, each measuring two spines of length log n. Space is O(log n) for the recursion.',
  question: 'Given the root of a complete binary tree, return how many nodes it has, faster than visiting every node.',
  approaches: [
    { name: 'Spine comparison', intuition: 'If the left and right spines have the same height, the subtree is perfect and holds 2^h − 1 nodes. Otherwise recurse into both children.', time: 'O(log² n)', space: 'O(log n)' },
  ],
};

const renderVisual = ({ run, step }) => <CountCompleteTreeNodesScene run={run} step={step} />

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

function CountCompleteTreeNodesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default CountCompleteTreeNodesVisualizer;

