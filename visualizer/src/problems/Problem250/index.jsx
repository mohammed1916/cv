import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/count-univalue-subtrees.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountUnivalueSubtreesScene from './CountUnivalueSubtreesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '250',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree (level-order array, null for an empty slot)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n) because each node is visited once. Space is O(h) for the recursion stack, where h is the tree height.',
  question: 'Count the subtrees in which every node holds the same value. A subtree is a node together with all of its descendants.',
  approaches: [
    { name: 'Post-order check', intuition: 'Ask each subtree whether its children are univalue and match the node. Answer bottom-up so each node is checked once.', time: 'O(n)', space: 'O(h)' },
  ],
}

function CountUnivalueSubtreesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountUnivalueSubtreesScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(CountUnivalueSubtreesVisualizer, storyGuide);
