import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--216.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CombinationSumIIIScene from './CombinationSumIIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '216',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"k": count, "n": target}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ k: example.k, n: example.n }) })),
  complexity: 'Time is bounded by the 2^9 = 512 digit subsets, so O(2^9 × 9) work at most. Space is O(k) for the path plus the output.',
  question: 'Find every set of k different digits from 1 to 9 whose sum is n. Each combination appears once.',
  approaches: [
    { name: 'Backtracking with ascending digits', intuition: 'Choose digits in increasing order so each set is built once, prune when the remaining sum is not positive, and record only when k digits sum to n.', time: 'O(2^9 × 9)', space: 'O(k)' },
  ],
}

function CombinationSumIIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CombinationSumIIIScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Digits are tried in ascending order, so each set of digits is built exactly once.</p>
  </>} />
}

export default withProblemStory(CombinationSumIIIVisualizer, storyGuide);
