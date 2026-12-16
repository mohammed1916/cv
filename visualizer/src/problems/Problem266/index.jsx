import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/266.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem266Scene from './Problem266Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '266',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Text (letters to test)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input[0] })),
  complexity: 'Time is O(n) for n characters, with at most one set entry per distinct letter. Space is O(k) for k distinct letters.',
  question: 'Decide whether the letters of a string can be rearranged into a palindrome.',
  approaches: [
    { name: 'Odd-count set', intuition: 'Toggle each letter in a set as it is read. A palindrome needs at most one letter left in the set, since only the centre may have an odd count.', time: 'O(n)', space: 'O(k)' },
  ],
}

function Problem266Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem266Scene run={run} step={step} />} />
}

export default withProblemStory(Problem266Visualizer, storyGuide);
