import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/subtree-of-another-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubtreeScene from './SubtreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '572',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with root and sub arrays (level order, null for missing children)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ root: example.root, sub: example.sub }) })),
  complexity: 'Time is O(n × m) in the worst case, where n is the size of root and m is the size of subRoot. Space is O(h) for the recursion, where h is the height of root.',
  question: 'Given two binary trees, decide whether one of the subtrees of the first tree has exactly the same structure and values as the second.',
  approaches: [
    { name: 'Check every node with an identical-tree helper', intuition: 'At each node of root, run an identical-tree comparison against subRoot. Stop at the first full match.', time: 'O(n × m)', space: 'O(h)' },
  ],
}

function SubtreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SubtreeScene run={run} step={step} />} />
}

export default withProblemStory(SubtreeVisualizer, storyGuide);
