import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--204.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountPrimesScene from './CountPrimesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '204',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (whole number, visual limit 200)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n log log n) for the sieve. Space is O(n) for the boolean grid.',
  question: 'Given n, count the prime numbers strictly less than n.',
  approaches: [
    { name: 'Sieve of Eratosthenes', intuition: 'Start with every candidate marked prime. For each prime i with i*i below n, mark its multiples from i*i upward as composite. Survivors are prime.', time: 'O(n log log n)', space: 'O(n)' },
    { name: 'Trial division per number', intuition: 'Test each k below n by dividing by every d with d*d <= k. Simpler, but much slower for large n.', time: 'O(n * sqrt(n))', space: 'O(1)' },
  ],
}

function CountPrimesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountPrimesScene run={run} step={step} />} />
}

export default withProblemStory(CountPrimesVisualizer, storyGuide);
