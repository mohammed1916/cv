import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/concatenated-words.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordChainScene from './WordChainScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '472',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Words (JSON array of unique lowercase words)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.words) })),
  complexity: 'Time is O(W * L^2) for W words of length up to L, with each set lookup costing O(L). Space is O(L) per word plus the word set. The visual is capped at 10 words of 16 letters.',
  question: 'Given unique lowercase words, return every word that can be built by joining two or more of the other listed words, reusing pieces if needed.',
  approaches: [
    { name: 'Word break per word', intuition: 'For each word, mark which prefixes can be built from listed pieces (excluding the whole word). The word qualifies when its full-length entry is true.', time: 'O(W * L^2)', space: 'O(L + W)' },
  ],
}

function ConcatenatedWordsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordChainScene run={run} step={step} />} />
}

export default withProblemStory(ConcatenatedWordsVisualizer, storyGuide);
