import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/skyline-problem.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SkylineProblemScene from './SkylineProblemScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '218',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of [left, right, height]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.buildings) })),
  complexity: 'Time is O(n log n) for the sort plus the active-height updates; this trace recomputes the maximum with a scan, so it is O(n^2) in the worst case. Space is O(n).',
  question: 'Given buildings as [left, right, height] on a flat ground, return the key points where the outline of the skyline changes height.',
  approaches: [
    { name: 'Sweep line with active heights', intuition: 'Sweep left to right over start and end events, keep the active heights in a multiset, and record a key point only when the tallest active height changes.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function SkylineProblemVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SkylineProblemScene run={run} step={step} />} />
}

export default withProblemStory(SkylineProblemVisualizer, storyGuide);
