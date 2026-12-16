import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/max-product-word-lengths.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaximumProductofWordLengthsScene from './MaximumProductofWordLengthsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '318',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Input as JSON: { "words": ["lowercase", "words"] }',
  // The "One word" preset is dropped: the official statement requires at least two words.
  examples: authoredExamples.filter(example => example.words.length >= 2).map(example => ({ label: example.label, input: JSON.stringify({ words: example.words }) })),
  complexity: 'Time is O(n² + L) for n words with total length L: the pair check is O(1) per pair on bitmasks. Space is O(n).',
  question: 'Find two words with no letter in common, and return the largest product of their lengths.',
  approaches: [
    { name: 'Letter bitmasks and pair check', intuition: 'Store each word as a 26-bit set of letters; two words are disjoint exactly when their masks AND to zero.', time: 'O(n² + L)', space: 'O(n)' },
  ],
}

function MaximumProductofWordLengthsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaximumProductofWordLengthsScene run={run} step={step} />} />
}

export default withProblemStory(MaximumProductofWordLengthsVisualizer, storyGuide);
