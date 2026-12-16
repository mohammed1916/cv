import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--173.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BSTIteratorScene from './BSTIteratorScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// The authored "Negative keys" preset breaks the official value range (0 <= Node.val), so it is
// replaced by a valid zero-key preset here. The shared preset file is left unchanged.
const examples = [
  ...authoredExamples.filter(example => example.label !== 'Negative keys'),
  { label: 'Zero key and right chain', input: [4, 0, 9, null, 2] },
].map(example => ({ label: example.label, input: JSON.stringify(example.input) }))

const definition = {
  ...algorithm,
  number: '173',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order tree (JSON array, null for a missing child)',
  examples,
  complexity: 'Each next() and hasNext() is O(1) amortised. Space is O(h), the tree height, for the stack.',
  question: 'Build an iterator over a binary search tree that returns the values in ascending order, one call to next() at a time.',
  approaches: [
    { name: 'Controlled in-order stack', intuition: 'Keep the pending left spine on a stack. Each next() pops the smallest pending node and pushes the left spine of its right child.', time: 'O(1) amortised per call', space: 'O(h)' },
  ],
}

function BSTIteratorVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BSTIteratorScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(BSTIteratorVisualizer, storyGuide);
