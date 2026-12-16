import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/lcabst.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LCABSTScene from './LCABSTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '235',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree as JSON: {"root": [...], "p": n, "q": m}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ root: JSON.parse(example.arrInput), p: example.p, q: example.q }),
  })),
  complexity: 'Time is O(h) where h is the tree height, because each step goes down one level. Space is O(1) for the iterative walk.',
  question: 'In a binary search tree, find the lowest node that has both given values somewhere below it (a node counts as its own descendant).',
  approaches: [
    { name: 'Walk down by ordering', intuition: 'If both targets are smaller than the current node, go left. If both are larger, go right. Otherwise the current node splits them, so it is the answer.', time: 'O(h)', space: 'O(1)' },
  ],
};

function LCABSTVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LCABSTScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />;
}

export default withProblemStory(LCABSTVisualizer, storyGuide);
