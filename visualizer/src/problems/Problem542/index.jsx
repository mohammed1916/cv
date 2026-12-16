import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/01-matrix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ZeroOneMatrixScene from './ZeroOneMatrixScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '542',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON matrix of 0 and 1 rows',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.mat) })),
  complexity: 'Time is O(m × n): each cell is dequeued once and checks four neighbours. Space is O(m × n) for the distance grid and queue. The visual view is limited to 8 by 8.',
  question: 'Given a grid of 0s and 1s with at least one 0, return a grid of the same size where each cell holds the distance to its nearest 0. Moves are up, down, left or right.',
  approaches: [
    { name: 'Multi-source BFS from every zero', intuition: 'Start one queue with all zero cells at distance 0. Expand in waves, so each cell is first reached through its nearest zero.', time: 'O(m × n)', space: 'O(m × n)' },
    { name: 'Dynamic programming in two passes', intuition: 'Sweep top-left to bottom-right, then bottom-right to top-left, taking the best neighbour plus one.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function ZeroOneMatrix() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ZeroOneMatrixScene run={run} step={step} />} />
}

export default withProblemStory(ZeroOneMatrix, storyGuide);
