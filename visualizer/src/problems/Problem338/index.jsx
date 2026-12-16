import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/counting-bits.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountingBitsScene from './CountingBitsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '338',
  intuition: 'We fill the counts one number at a time and repeat until n, reusing a count already known.',
  parse: parseInput,
  build: n => assertWorkspaceRun(algorithm, buildTrace(n)),
  inputLabel: 'n (0–20 in this view)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time O(n) and space O(n) for the answer array. Each value reuses dp[i >> 1], so no per-number bit loop is needed.',
  question: 'Given n, return an array of length n + 1 whose entry i is the number of 1 bits in the binary form of i.',
  approaches: [
    { name: 'Reuse the half value', intuition: 'Shifting i right drops its lowest bit, so dp[i >> 1] is already known. Add back the lowest bit with i & 1.', time: 'O(n)', space: 'O(n)' },
  ],
}

function CountingBitsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountingBitsScene run={run} step={step} />} />
}

export default withProblemStory(CountingBitsVisualizer, storyGuide);
