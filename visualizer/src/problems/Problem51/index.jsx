import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/nqueens.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_MAX_N } from './algorithm';
import NQueensScene from './NQueensScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '51',
  parse: parseInput,
  build: n => assertWorkspaceRun(algorithm, buildTrace(n)),
  inputLabel: `Board size n (whole number, visual limit ${VISUAL_MAX_N})`,
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n!) in the worst case, though pruning cuts most branches. Space is O(n) for the sets and recursion, plus the stored solutions.',
  question: 'Place n queens on an n×n board so that no two queens share a row, column or diagonal. Return every distinct placement.',
  approaches: [
    { name: 'Row-by-row backtracking with sets', intuition: 'Place one queen per row. Keep sets of used columns and diagonals, skip any attacked square, and undo each placement before the next column.', time: 'O(n!)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <NQueensScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function NQueensVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Place one queen per row while excluding occupied columns and diagonals, undoing each placement before trying another.</p>
    </>}
    />
  )
}
