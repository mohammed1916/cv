import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/house-robber-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem213Scene from './Problem213Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '213',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'House values as a JSON array, for example [2,3,2] (at most 100 houses)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): two linear passes over the houses. Space is O(1) for the two running values (the visual keeps full tables for display).',
  question: 'Houses stand in a circle, so the first and last houses are neighbours. Given non-negative house values, return the most money that can be robbed without robbing two adjacent houses.',
  approaches: [
    { name: 'Two linear passes', intuition: 'Either the first house is skipped or the last house is skipped, so run the linear house-robber DP on each range and keep the larger result.', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem213Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem213Scene run={run} step={step} />} />
}

export default withProblemStory(Problem213Visualizer, storyGuide);
