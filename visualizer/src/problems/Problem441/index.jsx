import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/arranging-coins.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ArrangingCoinsScene from './ArrangingCoinsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '441',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'n (coins)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(sqrt(n)) because the loop adds one row per step and rows grow linearly. Space is O(1).',
  question: 'Given n coins, build a staircase whose i-th row holds i coins (the last row may be incomplete). Return the number of complete rows.',
  approaches: [
    { name: 'Subtract row by row', intuition: 'Keep taking the next row while enough coins remain; the count of rows taken is the answer.', time: 'O(sqrt(n))', space: 'O(1)' },
    { name: 'Closed form with binary search', intuition: 'Find the largest k with k(k+1)/2 <= n using the square root or binary search.', time: 'O(1) or O(log n)', space: 'O(1)' },
  ],
}

function ArrangingCoinsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ArrangingCoinsScene run={run} step={step} />} />
}

export default withProblemStory(ArrangingCoinsVisualizer, storyGuide);
