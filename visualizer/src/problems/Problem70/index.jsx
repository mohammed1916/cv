import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/climbing-stairs.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ClimbingStairsScene from './ClimbingStairsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '70',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Number of steps n (1–45)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n) for the loop. Space is O(1) for the two rolling variables (the visual keeps the full row only for display).',
  question: 'Count the distinct ways to climb a staircase of n steps when each move climbs one or two steps.',
  approaches: [
    { name: 'Rolling two-variable DP', intuition: 'The ways to reach a step equal the ways to reach the step before plus the step before that. Keep only the last two values.', time: 'O(n)', space: 'O(1)' },
  ],
}

function ClimbingStairsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ClimbingStairsScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><ClimbingStairsVisualizer /></StoryGuideContext.Provider>
}
