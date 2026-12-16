import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/verify-preorder-serialization-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import VerifyPreorderSerializationScene from './VerifyPreorderSerializationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '331',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Comma-separated preorder tokens',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.preorder })),
  complexity: 'Time is O(n) for n tokens, and each token is handled once. Space is O(n) for the token list; the slot count itself is one number.',
  question: 'Given a preorder listing of a binary tree in which "#" marks an empty child, decide whether the listing describes exactly one complete tree.',
  approaches: [
    { name: 'Open-slot counting', intuition: 'Start with one slot for the root. Every token fills a slot. A value adds two slots, and "#" adds none. Valid when slots never go negative and end at zero.', time: 'O(n)', space: 'O(n)' },
  ],
}

function VerifyPreorderSerializationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <VerifyPreorderSerializationScene run={run} step={step} />} />
}

export default withProblemStory(VerifyPreorderSerializationVisualizer, storyGuide);
