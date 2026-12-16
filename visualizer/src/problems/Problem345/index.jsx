import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-vowels.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseVowelsScene from './ReverseVowelsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '345',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'String (printable ASCII, up to 60 characters in this diagram)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n): each pointer moves inward at most once. Space is O(n) for the character array in this version.',
  question: 'Reverse only the vowels of a string, leaving consonants, spaces and punctuation in their original positions.',
  approaches: [
    { name: 'Two pointers on vowels', intuition: 'Move a left pointer to the next vowel and a right pointer to the previous vowel, swap them, and move both inward.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ReverseVowelsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseVowelsScene run={run} step={step} />} />
}

export default withProblemStory(ReverseVowelsVisualizer, storyGuide);
