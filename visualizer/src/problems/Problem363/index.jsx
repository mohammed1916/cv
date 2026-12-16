import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--363.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem363Scene from './Problem363Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '363',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON: {"matrix": [[...], ...], "K": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ matrix: example.matrix, K: example.K }),
  })),
  complexity: 'Time is O(n^2 · m log m) for an m×n matrix: each column pair costs a sorted-prefix scan with binary search. Space is O(m).',
  question: 'Given a matrix and a number K, find the largest sum of any axis-aligned rectangle whose sum does not exceed K.',
  approaches: [
    { name: 'Column pairs with sorted prefix sums', intuition: 'Fix two columns, collapse rows into sums, then search prefix sums with binary search for the smallest prefix at least running - K.', time: 'O(n^2 · m log m)', space: 'O(m)' },
  ],
}

function Problem363Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem363Scene run={run} step={step} />} />
}

export default withProblemStory(Problem363Visualizer, storyGuide);
