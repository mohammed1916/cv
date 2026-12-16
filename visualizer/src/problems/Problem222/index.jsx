import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/count-complete-tree-nodes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountCompleteTreeNodesScene from './CountCompleteTreeNodesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '222',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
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

function CountCompleteTreeNodesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountCompleteTreeNodesScene run={run} step={step} />} />
}

export default withProblemStory(CountCompleteTreeNodesVisualizer, storyGuide);
