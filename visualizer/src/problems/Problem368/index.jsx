import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--368.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem368Scene from './Problem368Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '368',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'nums (JSON array of distinct positive integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n²) for n numbers: every pair is compared once after sorting. Space is O(n) for the DP and parent arrays.',
  question: 'Given distinct positive integers, return a largest subset in which every pair satisfies divisibility.',
  approaches: [
    { name: 'Sorted longest-chain DP', intuition: 'After sorting, a divisible chain is increasing, so each number can extend the best chain ending at any earlier divisor. Keep a parent link to rebuild the chain.', time: 'O(n²)', space: 'O(n)' },
  ],
}

function Problem368Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem368Scene run={run} step={step} />} />
}

export default withProblemStory(Problem368Visualizer, storyGuide);
