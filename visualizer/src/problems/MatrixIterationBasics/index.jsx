import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/matrix-iteration-basics.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MatrixIterationScene from './MatrixIterationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: 'B1',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"pattern", "matrix", optional "when"}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ pattern: 'upper', matrix: example.matrix }),
  })),
  complexity: 'Time is O(rows × cols) because every cell is checked once. Space is O(rows × cols) for the visited values in this visual.',
  question: 'Given a matrix, visit the cells that satisfy one pattern (full, upper triangular, lower triangular, main diagonal, anti diagonal) using nested loops.',
  approaches: [
    { name: 'Nested loops with a condition', intuition: 'Scan rows in order and test each column against the pattern. Each pattern is one condition on (i, j).', time: 'O(rows × cols)', space: 'O(1) extra for the test' },
  ],
}

function MatrixIterationBasics() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <MatrixIterationScene run={run} step={step} />} />
}

export default withProblemStory(MatrixIterationBasics, storyGuide);
