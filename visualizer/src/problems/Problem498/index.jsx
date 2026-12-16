import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/diagonal-traverse.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DiagonalTraverseScene from './DiagonalTraverseScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '498',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Matrix as JSON rows (for example [[1,2],[3,4]])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.mat) })),
  complexity: 'Time is O(m × n): every cell is appended once. Space is O(m × n) for the output; the walk itself keeps O(1) extra state.',
  question: 'Given a matrix, return its values in zigzag order along its anti-diagonals: alternate up-right and down-left walks.',
  approaches: [
    { name: 'Diagonal walk with alternating direction', intuition: 'Group cells by row + column. Walk even diagonals up-right and odd diagonals down-left, clamping the start to the matrix edge.', time: 'O(m × n)', space: 'O(m × n) output' },
  ],
}

function DiagonalTraverseVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DiagonalTraverseScene run={run} step={step} />} />
}

export default withProblemStory(DiagonalTraverseVisualizer, storyGuide);
