import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/remove-duplicates.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RemoveDuplicatesScene from './RemoveDuplicatesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '26',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sorted array (JSON integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): one scan with a constant-time comparison and write per element. Space is O(1), because the array is changed in place.',
  question: 'Given a sorted array, move each distinct value to the front in its original order, in place. Return how many distinct values there are.',
  approaches: [
    { name: 'Two indices (write slot and scan)', intuition: 'Because equal values are adjacent, compare each value with the last kept value. Copy only new values forward into the write slot.', time: 'O(n)', space: 'O(1)' },
  ],
}

function RemoveDuplicatesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveDuplicatesScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><RemoveDuplicatesVisualizer /></StoryGuideContext.Provider>
}
