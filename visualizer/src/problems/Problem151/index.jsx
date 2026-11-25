import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-words-in-a-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseWordsScene from './ReverseWordsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '151',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Sentence (letters, digits and spaces)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for n characters: each character is visited a constant number of times, and the join copies the words once. Space is O(n) for the word list and output.',
  question: 'Given a sentence, return the words in reverse order, separated by exactly one space and without leading or trailing spaces.',
  approaches: [
    { name: 'Split, reverse, join', intuition: 'Collect the words between spaces with two pointers, reverse the list, and join it with single spaces.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ReverseWordsVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseWordsScene run={run} step={step} />} />
}

export default withProblemStory(ReverseWordsVisualizer, storyGuide);
