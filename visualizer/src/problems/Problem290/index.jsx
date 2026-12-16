import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/290.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordPatternScene from './WordPatternScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '290',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Pattern, a space, then the words',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input.join(' ') })),
  complexity: 'Time is O(n + m) for n pattern letters and m characters of words, since each word is compared through two hash maps. Space is O(n) for the maps.',
  question: 'Decide whether a pattern and a sentence follow the same one-to-one pairing: equal letters need equal words, and different letters need different words.',
  intuition: 'Walk the letters and words together. Keep one map from letter to word and one from word to letter; any conflict in either map means the pairing is broken.',
  approaches: [
    { name: 'Two hash maps', intuition: 'Map each letter to its word and each word to its letter. Any conflict in either direction means the pairing is not one-to-one.', time: 'O(n + m)', space: 'O(n)' },
  ],
}

function WordPatternVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordPatternScene run={run} step={step} />} />
}

export default withProblemStory(WordPatternVisualizer, storyGuide);
