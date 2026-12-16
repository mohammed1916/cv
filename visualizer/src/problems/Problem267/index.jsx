import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/267.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem267Scene from './Problem267Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '267',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Text (at most 9 characters for the visual)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input[0] })),
  complexity: 'Time is O(n/2 · n!!) in the worst case, where the number of distinct palindromes is bounded by the arrangements of the left half. Space is O(n) for the recursion plus the output.',
  question: 'Given a string, list every distinct palindrome that can be formed by rearranging its letters.',
  intuition: 'A palindrome is fixed by its left half, so count letters, allow at most one odd letter for the middle, then build each distinct left half by backtracking and mirror it.',
  approaches: [
    { name: 'Half-string backtracking', intuition: 'Check that at most one letter has an odd count, then build each distinct left half by choosing letters from the half-count pool and mirror it around the middle letter.', time: 'O(n/2 · distinct halves)', space: 'O(n)' },
  ],
}

function Problem267Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem267Scene run={run} step={step} />} />
}

export default withProblemStory(Problem267Visualizer, storyGuide);
