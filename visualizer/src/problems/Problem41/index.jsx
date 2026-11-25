import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/first-missing-positive.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FirstMissingPositiveScene from './Problem41Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '41',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of integers (e.g. [3,4,-1,1])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): each value is moved into its home slot at most once, and the final scan is linear. Space is O(1) because the array is rearranged in place.',
  question: 'Given an array of integers, return the smallest positive integer that does not appear in it, using only constant extra space.',
  approaches: [
    { name: 'Cyclic placement', intuition: 'Use the array itself as a hash table. Swap each value in 1..n into the slot whose index is value - 1, then the first slot holding the wrong value reveals the answer.', time: 'O(n)', space: 'O(1)' },
  ],
}

function FirstMissingPositiveVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <FirstMissingPositiveScene run={run} step={step} />} />
}

export default withProblemStory(FirstMissingPositiveVisualizer, storyGuide);
