import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/implement-rand10.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem470Scene from './Problem470Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '470',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number of rand10 samples n',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.calls) })),
  complexity: 'Each accepted sample takes an expected 49/40 pairs of rand7 calls, so about 2.45 rand7 calls per sample. Space is O(1) per sample.',
  question: 'Using only a uniform generator of integers 1 to 7, produce integers 1 to 10 with equal probability.',
  approaches: [
    { name: 'Two rand7 calls with rejection', intuition: 'Two rand7 calls give 49 equally likely pairs. Keep the first 40 and map them onto 1 to 10 four times each. Redraw on the other 9.', time: 'Expected O(1) per sample', space: 'O(1)' },
  ],
}

function Problem470Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem470Scene run={run} step={step} />} />
}

export default withProblemStory(Problem470Visualizer, storyGuide);
