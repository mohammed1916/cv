import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/word-frequency.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordFrequencyScene from './WordFrequencyScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '192',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Words file text (words separated by whitespace)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input.join('\n') })),
  complexity: 'Time O(n log n) for the sort of n words. Space O(n) for the words and the pairs.',
  question: 'Count how often each word appears in a text and print "word count" lines, highest count first. This is a shell task; the visual models the pipeline.',
  approaches: [
    { name: 'Split, sort, count runs, rank', intuition: 'Put one word per line, sort so equal words are adjacent, count each run, then sort the runs by count and print them.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function WordFrequencyVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordFrequencyScene run={run} step={step} />} />
}

export default withProblemStory(WordFrequencyVisualizer, storyGuide);
