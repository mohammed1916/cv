import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--378.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KthSmallestMatrixScene from './KthSmallestMatrixScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '378',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Input JSON: {"matrix": [[...]], "k": n}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ matrix: example.matrix, k: example.k }) })),
  complexity: 'Time is O(n + k log n) with a heap of at most n column frontiers. Space is O(n) for the heap.',
  intuition: 'We do this step and repeat it until k - 1 values are removed: pop the smallest frontier cell and advance its column.',
  question: 'Given an n × n matrix whose rows and columns are sorted, find the k-th smallest value counting duplicates.',
  approaches: [
    { name: 'Column-frontier min-heap', intuition: 'Each column is sorted, so its next unseen cell is its frontier. Pop the smallest frontier k − 1 times, advancing that column each time.', time: 'O(n + k log n)', space: 'O(n)' },
  ],
}

function KthSmallestMatrixVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <KthSmallestMatrixScene run={run} step={step} />} />
}

export default withProblemStory(KthSmallestMatrixVisualizer, storyGuide);
