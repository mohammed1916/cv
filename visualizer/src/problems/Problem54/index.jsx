import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/spiral-matrix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SpiralMatrixScene from './SpiralMatrixScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '54',
  parse: parseInput,
  build: matrix => assertWorkspaceRun(algorithm, buildTrace(matrix)),
  inputLabel: 'matrix (JSON array of equal-length rows, at most 10 × 10)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matrix) })),
  complexity: 'Time is O(m × n), each cell is visited once. Space is O(1) beyond the output list.',
  question: 'Return all values of an m × n matrix in clockwise spiral order, starting at the top-left cell.',
  approaches: [
    { name: 'Shrinking boundaries', intuition: 'Keep top, bottom, left and right. Walk each side in turn, then move that boundary inward. Guard the bottom and left sides so a single leftover row or column is not visited twice.', time: 'O(m × n)', space: 'O(1)' },
  ],
}

function SpiralMatrixVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SpiralMatrixScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.message}</p>} />
}

export default withProblemStory(SpiralMatrixVisualizer, storyGuide);
