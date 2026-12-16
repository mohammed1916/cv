import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sparse-matrix-multiplication.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SparseMatrixMultiplicationScene from './SparseMatrixMultiplicationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '311',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Matrices as JSON: {"mat1": [[…]], "mat2": [[…]]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ mat1: example.mat1, mat2: example.mat2 }),
  })),
  complexity: 'Time is O(m × k × n) in the worst case, but a zero in mat1 skips a whole inner loop, so the work follows the non-zero entries. Space is O(m × n) for the result.',
  question: 'Given two integer matrices whose inner sizes agree, return their product. Most entries are expected to be zero.',
  intuition: 'Walk the entries of the first matrix. A zero entry adds nothing, so skip it; a non-zero entry multiplies one row of the second matrix and adds into the result.',
  approaches: [
    { name: 'Skip zeros while accumulating', intuition: 'Walk each non-zero entry of mat1 once and add its contribution to the row of the result, using only non-zero entries of mat2.', time: 'O(m × k × n) worst case, fewer with zeros', space: 'O(m × n)' },
    { name: 'Plain triple loop', intuition: 'Compute every result cell as a dot product. Simple, but it does work on every zero.', time: 'O(m × k × n)', space: 'O(m × n)' },
  ],
}

function SparseMatrixMultiplicationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SparseMatrixMultiplicationScene run={run} step={step} />} />
}

export default withProblemStory(SparseMatrixMultiplicationVisualizer, storyGuide);
