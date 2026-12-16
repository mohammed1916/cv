import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/trapping-rain-water.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TrappingRainWaterScene from './TrappingRainWaterScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '42',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of bar heights (e.g. [0,1,0,2,1,0,1,3])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.height) })),
  complexity: 'Time is O(n): each pointer moves inward once. Space is O(1) for the two running maxima and the total.',
  question: 'Given non-negative bar heights, compute how much rain water the bars can hold between them after rain.',
  approaches: [
    { name: 'Two pointers', intuition: 'Keep a running maximum from each end. The lower of the two maxima limits the water above the bar at the side being processed, so that bar can be settled and its pointer moved inward.', time: 'O(n)', space: 'O(1)' },
  ],
}

function TrappingRainWaterVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TrappingRainWaterScene run={run} step={step} />} />
}

export default withProblemStory(TrappingRainWaterVisualizer, storyGuide);
