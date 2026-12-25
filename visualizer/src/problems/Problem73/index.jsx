import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/set-matrix-zeroes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SetMatrixZeroesScene from './SetMatrixZeroesScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '73',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Grid as JSON rows, for example [[1,0],[2,3]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matrix) })),
  complexity: 'Time is O(m × n) for an m by n grid. Space is O(m + n) for the marked row and column sets (the in-place O(1) variant is not shown).',
  question: 'Given an integer grid, set every cell in a row and a column to zero whenever that row or column already contains a zero, changing the grid in place.',
  approaches: [
    { name: 'Row and column marks', intuition: 'Record the rows and columns that hold an original zero, then clear every cell in a recorded row or column. Marks come from the original grid, so new zeros do not spread.', time: 'O(m × n)', space: 'O(m + n)' },
  ],
}

const renderVisual = ({ run, step }) => <SetMatrixZeroesScene run={run} step={step} />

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

export default function SetMatrixZeroesVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

