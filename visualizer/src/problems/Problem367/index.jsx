import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--367.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem367Scene from './Problem367Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '367',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'num (whole number from 1 to 2^31 - 1)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.value) })),
  complexity: 'Time is O(log n) for n = num: the range halves each iteration. Space is O(1).',
  question: 'Decide whether num is a perfect square without using a built-in square root.',
  approaches: [
    { name: 'Binary search on the root', intuition: 'The root lies in [1, num]. Square the midpoint, compare with num, and discard the half that cannot contain the root.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function Problem367Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem367Scene run={run} step={step} />} />
}

export default withProblemStory(Problem367Visualizer, storyGuide);
