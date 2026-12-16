import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--778.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SwimInRisingWaterScene from './SwimInRisingWaterScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// The preset named "High destination" repeats an official sample grid, so it is not published here.
const OFFICIAL_SAMPLE_GRID = '[[0,2],[1,3]]'

const definition = {
  ...algorithm,
  number: '778',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Square JSON grid of distinct heights',
  examples: authoredExamples
    .map(example => ({ label: example.label, input: JSON.stringify(example.input) }))
    .filter(example => example.input !== OFFICIAL_SAMPLE_GRID),
  complexity: 'Time is O(n² log(n²)): a binary search over n² time values, with a BFS over n² cells per probe. Space is O(n²).',
  question: 'Water rises over a square grid of distinct heights. Find the earliest time at which you can walk from the top-left corner to the bottom-right corner, moving between neighbouring cells that are no higher than the current water level.',
  approaches: [
    { name: 'Binary search on time with BFS', intuition: 'Feasibility is monotone in t, so binary search the least t. For each t, a BFS over cells at most t high checks whether the target is reachable.', time: 'O(n² log(n²))', space: 'O(n²)' },
  ],
}

function SwimInRisingWaterVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SwimInRisingWaterScene run={run} step={step} />} />
}

export default withProblemStory(SwimInRisingWaterVisualizer, storyGuide);
