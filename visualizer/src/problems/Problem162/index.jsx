import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-peak-element.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindPeakElementScene from './FindPeakElementScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '162',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of integers, adjacent values differ)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(log n): each probe discards half of the window. Space is O(1).',
  question: 'Given an array where adjacent values differ, return the index of any element that is strictly greater than its neighbours. A value beyond either end counts as minus infinity.',
  approaches: [
    { name: 'Binary search toward the higher neighbour', intuition: 'If the middle rises to its right neighbour, a peak must exist on the right. Otherwise a peak exists at the middle or on the left.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function FindPeakElementVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindPeakElementScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><FindPeakElementVisualizer /></StoryGuideContext.Provider>
}
