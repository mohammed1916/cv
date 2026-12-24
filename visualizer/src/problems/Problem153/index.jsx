import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-min-rotated-sorted-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindMinRotatedScene from './FindMinRotatedScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '153',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: 'Distinct integers as a JSON array, sorted then rotated',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(log n) because each comparison discards half of the window. Space is O(1).',
  question: 'A strictly increasing array of distinct integers has been rotated between 1 and n times. Return its smallest value in O(log n) time.',
  approaches: [
    { name: 'Binary search on the rotation point', intuition: 'Compare the middle with the right end. A larger middle means the drop is to its right; otherwise the middle may be the minimum.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function FindMinRotatedVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindMinRotatedScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><FindMinRotatedVisualizer /></StoryGuideContext.Provider>
}
