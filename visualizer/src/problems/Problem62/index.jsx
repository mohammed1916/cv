import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/unique-paths.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UniquePathsScene from './UniquePathsScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '62',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with m and n',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ m: example.m, n: example.n }) })),
  complexity: 'Time is O(m × n) for filling the table. Space is O(m × n) for the table (it can be reduced to one row).',
  question: 'Count the routes from the top-left cell to the bottom-right cell of an m by n grid when each move goes one cell right or one cell down.',
  approaches: [
    { name: 'Table of route counts', intuition: 'The number of routes into a cell equals the routes into the cell above plus the routes into the cell to its left. Fill the table row by row.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

const renderVisual = ({ run, step }) => <UniquePathsScene run={run} step={step} />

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

export default function UniquePathsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

