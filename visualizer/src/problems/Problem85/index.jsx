import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/local--85.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import MaximalRectangleScene from './MaximalRectangleScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '85',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Binary matrix (JSON array of rows of "0" and "1")',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: `Time is O(m × n): each row updates n heights and runs one stack sweep over n columns. Space is O(n) for heights and the stack. The visual shows at most ${VISUAL_LIMIT} rows and columns.`,
  intuition: 'Count the 1s above each cell in its column, then reuse the histogram method on every row.',
  question: 'Given a rectangular grid of 0s and 1s, find the area of the largest rectangle that contains only 1s.',
  approaches: [
    { name: 'Row heights with a histogram sweep', intuition: 'Treat each row as the bottom edge of a histogram whose bar heights count consecutive 1s above it. Then find the largest histogram rectangle for that row with a monotonic stack.', time: 'O(m × n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <MaximalRectangleScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function MaximalRectangleVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default MaximalRectangleVisualizer;
