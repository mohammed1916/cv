import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-words-in-string-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseWordsScene from './ReverseWordsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '186',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Text of lowercase letters and single spaces',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input.join('') })),
  complexity: 'Time is O(n): one pass to reverse the whole array and one pass to reverse each word, with each character swapped at most twice. Space is O(1) extra, because the array is changed in place.',
  question: 'Given a character array holding words separated by single spaces, reverse the order of the words while keeping each word spelled the same, changing the array in place.',
  intuition: 'Reversing the whole array puts the words in the right order but spells each one backwards. Reversing each word again fixes the spelling without extra space.',
  approaches: [
    { name: 'Reverse all, then reverse each word', intuition: 'Reverse the whole array so the words are in reverse order but each word is backwards. Reverse each word again to restore its spelling.', time: 'O(n)', space: 'O(1)' },
    { name: 'Copy the words into a new list', intuition: 'Split the text, reverse the word list, and join it. This is simple but uses O(n) extra space, which the in-place rule forbids.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ReverseWordsInAStringIiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseWordsScene run={run} step={step} />} />
}

export default withProblemStory(ReverseWordsInAStringIiVisualizer, storyGuide);
