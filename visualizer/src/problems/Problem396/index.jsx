import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rotate-function.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem396Scene from './Problem396Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '396',
  intuition: 'We rotate one step at a time and repeat a constant-time update to F, until every rotation has been checked.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Numbers (comma list or JSON array, up to 12 for the visual)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.nums.join(', ') })),
  complexity: 'Time is O(n) after computing F(0) in O(n), since each rotation reuses the previous F and the total sum. Space is O(1) beyond the input.',
  question: 'Given an integer array, rotate it one step at a time and find the maximum value of F(k) = sum of i × arr_k[i] over all rotations.',
  approaches: [
    { name: 'Incremental update from F(k-1)', intuition: 'Moving the last element to the front adds the total sum and subtracts n times that element, so each F(k) follows in O(1).', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem396Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem396Scene run={run} step={step} />} />
}

export default withProblemStory(Problem396Visualizer, storyGuide);
