import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/path-sum-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PathSumScene from './PathSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '437',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: {"tree": [level order, null = no child], "target": n}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ tree: example.tree, target: example.target }) })),
  complexity: 'Time is O(n): each node is entered once and each prefix is added and removed once. Space is O(h) for the branch plus the prefix counts, where h is the tree height.',
  question: 'Count the downward paths in a binary tree whose node values add up to the target. A path may start and end at any nodes, not only at the root or a leaf.',
  approaches: [
    { name: 'Prefix sums on the current branch', intuition: 'Keep how often each running sum has appeared on the current root-to-node branch; a prefix equal to running minus target ends a matching path here.', time: 'O(n)', space: 'O(h)' },
  ],
}

function PathSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PathSumScene run={run} step={step} />} />
}

export default withProblemStory(PathSumVisualizer, storyGuide);
