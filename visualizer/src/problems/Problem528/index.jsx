import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/random-pick-with-weight.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RandomPickWithWeightScene from './RandomPickWithWeightScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '528',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'w (JSON array of positive integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.w) })),
  complexity: 'Constructor is O(n) for the prefix sums. Each pick is O(log n) by binary search. Space is O(n).',
  question: 'Given positive weights, pick an index at random so that index i is chosen with probability w[i] divided by the sum of all weights.',
  approaches: [
    { name: 'Prefix sums with binary search', intuition: 'Lay the weights end to end as consecutive integer intervals. Draw one integer in the total range and binary-search for the interval that contains it.', time: 'O(n) setup, O(log n) per pick', space: 'O(n)' },
  ],
}

function RandomPickWithWeightVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RandomPickWithWeightScene run={run} step={step} />} />
}

export default withProblemStory(RandomPickWithWeightVisualizer, storyGuide);
