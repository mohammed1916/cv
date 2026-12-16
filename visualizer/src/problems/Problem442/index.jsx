import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-all-duplicates-in-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DuplicatesInArrayScene from './DuplicatesInArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '442',
  parse: parseInput,
  build: input => assertWorkspaceRun(algorithm, buildTrace(input)),
  inputLabel: 'nums (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): each element is visited once. Extra space is O(1) because the array itself records the seen values; only the output list is added.',
  question: 'Given an array of length n whose values lie in 1..n and each value appears once or twice, return every value that appears twice.',
  approaches: [
    { name: 'Sign marking in place', intuition: 'Use the slot at |v| - 1 as a seen flag: negate it on the first visit, and a negative slot on a later visit means a duplicate.', time: 'O(n)', space: 'O(1) extra' },
    { name: 'Hash set', intuition: 'Remember each value in a set and record a value when it is already present.', time: 'O(n)', space: 'O(n)' },
  ],
}

function DuplicatesInArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DuplicatesInArrayScene run={run} step={step} />} />
}

export default withProblemStory(DuplicatesInArrayVisualizer, storyGuide);
