import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/trapping-rain-water-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TrappingWaterScene from './TrappingWaterScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '407',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Height map (JSON array of equal-length rows)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.heightMap) })),
  complexity: 'Time is O(mn log(mn)) because each cell is pushed and popped once from a heap. Space is O(mn) for the visited grid and the heap.',
  question: 'Given a grid of non-negative heights, compute how much rain water the cells can hold when bounded by higher cells around them.',
  approaches: [
    { name: 'Min-heap flood from the border', intuition: 'Water escapes through the lowest border first. Expand the lowest frontier cell inward; a neighbour lower than that level holds water up to it, otherwise it becomes the new frontier.', time: 'O(mn log(mn))', space: 'O(mn)' },
  ],
}

function TrappingRainWaterVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TrappingWaterScene run={run} step={step} />} />
}

export default withProblemStory(TrappingRainWaterVisualizer, storyGuide);
