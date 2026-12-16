import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reshape-matrix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReshapeMatrixScene from './ReshapeMatrixScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '566',
  intuition: "We fill the new grid cell by cell from the flat list, and we repeat until every target cell is set.",
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with mat, r and c (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ mat: example.mat, r: example.r, c: example.c }) })),
  complexity: 'Time is O(m * n) to flatten and O(r * c) to fill, which is O(m * n) overall. Space is O(m * n) for the flat list and the result.',
  question: 'Reshape an m x n matrix into r x c with the same cells in row-major order. If the cell counts differ, return the original matrix.',
  approaches: [
    { name: 'Flatten then refill', intuition: 'Read the cells in row-major order into one list, then fill the r x c grid so that cell (i, j) takes list entry i * c + j.', time: 'O(m * n)', space: 'O(m * n)' },
  ],
}

function ReshapeMatrixVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReshapeMatrixScene run={run} step={step} />} />
}

export default withProblemStory(ReshapeMatrixVisualizer, storyGuide);
