import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--63.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UniquePathsIIScene from './UniquePathsIIScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '63',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with obstacleGrid (0 open, 1 blocked)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ obstacleGrid: example.obstacleGrid }) })),
  complexity: 'Time is O(m × n) for one pass over the grid. Space is O(m × n) for the table (it can be reduced to one row).',
  question: 'Count the right-and-down routes from the top-left cell to the bottom-right cell of a grid where some cells are blocked. Blocked cells cannot be entered.',
  approaches: [
    { name: 'Table with blocked zeros', intuition: 'Keep the route-count table from the open-grid version, but force each blocked cell to 0 so that routes through it contribute nothing.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

const renderVisual = ({ run, step }) => <UniquePathsIIScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function UniquePathsIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each open cell only needs the counts from its top and left neighbours. A blocked cell is 0, so it adds nothing to the cells after it.</p>
  </>} />
}

