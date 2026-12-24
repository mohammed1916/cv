import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-minimum-in-rotated-sorted-array-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindMinimumInRotatedSortedArrayIIScene from './FindMinimumInRotatedSortedArrayIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '154',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: 'Integers as a JSON array, sorted then rotated (duplicates allowed)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(log n) when values are distinct, but O(n) in the worst case because equal ends can force one-at-a-time shrinking. Space is O(1).',
  question: 'A non-decreasing array has been rotated between 1 and n times and may contain duplicates. Return its smallest value.',
  approaches: [
    { name: 'Binary search with a duplicate fallback', intuition: 'When the middle equals the right end, the break could be on either side, so drop one right value and continue.', time: 'O(n) worst case', space: 'O(1)' },
  ],
}

function FindMinimumInRotatedSortedArrayIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindMinimumInRotatedSortedArrayIIScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><FindMinimumInRotatedSortedArrayIIVisualizer /></StoryGuideContext.Provider>
}
