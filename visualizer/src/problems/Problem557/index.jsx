import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-words-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseWordsScene from './ReverseWordsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '557',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Sentence (string s, single-space separated words)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n) for n characters: every character is visited once when its word is reversed. Space is O(n) for the output pieces.',
  question: 'Reverse the characters inside each word of a string while keeping the spaces and the order of the words.',
  intuition: 'We split the string at spaces and repeat for each word, reversing it in place, until the word list ends.',
  approaches: [
    { name: 'Split, reverse, join', intuition: 'Split at spaces, reverse each piece, and join the pieces with the same spaces.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ReverseWordsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseWordsScene run={run} step={step} />} />
}

export default withProblemStory(ReverseWordsVisualizer, storyGuide);
