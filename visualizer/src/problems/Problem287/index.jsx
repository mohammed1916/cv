import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-duplicate.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindDuplicateScene from './FindDuplicateScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '287',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array nums (length n + 1, values 1..n)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) and space is O(1): the array is never modified and no set of seen values is kept.',
  intuition: 'Follow the jumps from index to value. Two walkers that move at different speeds must meet inside the loop that the jumps form, and the entrance to that loop is the repeated value.',
  question: 'Given n + 1 integers, each between 1 and n, where exactly one value repeats, find the repeated value without changing the array and with constant extra space.',
  approaches: [
    { name: "Floyd's cycle detection", intuition: 'Treat index i as a pointer to nums[i]. Because values are at most n, the walk must enter a cycle, and the cycle entrance is the repeated value.', time: 'O(n)', space: 'O(1)' },
  ],
}

function FindDuplicate() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindDuplicateScene run={run} step={step} />} />
}

export default withProblemStory(FindDuplicate, storyGuide);
