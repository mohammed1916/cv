import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/burst-balloons.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BurstBalloonsScene from './BurstBalloonsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '312',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Balloon values as a JSON array, e.g. [3, 1, 5, 8]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n³) for n padded balloons (three nested loops over the interval and split point). Space is O(n²) for the dp table.',
  question: 'Given balloons with point values, bursting one earns the product of its value and its two current neighbours. Find the most coins possible after bursting all of them.',
  intuition: 'Think about the balloon burst last inside an interval. Its outside neighbours are still present, so the two sides become independent smaller problems.',
  approaches: [
    { name: 'Interval DP by last balloon', intuition: 'Choose the balloon burst last inside each interval. Its outside neighbours are fixed then, so the two sides split into independent subproblems.', time: 'O(n³)', space: 'O(n²)' },
    { name: 'Recursion over remaining balloons', intuition: 'Try each balloon as the next to burst and recurse on the rest. Correct, but it repeats subproblems without a table.', time: 'exponential without memo', space: 'O(n)' },
  ],
}

function BurstBalloonsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BurstBalloonsScene run={run} step={step} />} />
}

export default withProblemStory(BurstBalloonsVisualizer, storyGuide);
