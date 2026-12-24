import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--221.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaximalSquareScene from './MaximalSquareScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '221',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Binary matrix as a JSON array of rows of "0" and "1"',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify(example.input),
  })),
  complexity: 'Time is O(m × n) for an m × n matrix. Space is O(m × n) for the dp table (it can be reduced to one row).',
  question: 'Given a grid of "0" and "1" cells, find the largest square made only of "1" cells and return its area.',
  intuition: 'We do this step and repeat it until every cell has been visited. Each "1" cell asks its top, left and diagonal neighbours how large a square they support, then adds itself.',
  approaches: [
    { name: 'Square dynamic programming', intuition: 'The largest square ending at a cell is one more than the smallest of the squares ending at its top, left and diagonal neighbours.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
};

const renderVisual = ({ run, step }) => <MaximalSquareScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function MaximalSquareVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default MaximalSquareVisualizer;

