import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--421.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import XorBitsScene from './XorBitsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '421',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Numbers (JSON array of integers from 0 to 2^31 - 1)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(31 × n): one pass per bit over the numbers. Space is O(n) for the prefix set of one bit. A binary trie gives the same bound with O(31 × n) nodes.',
  question: 'Given an array of non-negative integers, find the largest value of nums[i] XOR nums[j] over pairs of positions.',
  approaches: [
    { name: 'Bit by bit with prefix sets', intuition: 'Decide bits from high to low. For each bit, check whether two numbers with prefixes differing by the candidate exist, using a hash set of prefixes.', time: 'O(31 × n)', space: 'O(n)' },
    { name: 'All pairs', intuition: 'Compare every pair of numbers. Simple and correct, but quadratic in the array length.', time: 'O(n²)', space: 'O(1)' },
  ],
}

function MaxXorVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <XorBitsScene run={run} step={step} />} />
}

export default withProblemStory(MaxXorVisualizer, storyGuide);
