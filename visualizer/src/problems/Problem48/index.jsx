import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/rotate-image.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RotateImageScene from './RotateImageScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '48',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Square matrix as JSON rows',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matrix) })),
  complexity: 'Time is O(n²) and extra space is O(1), because the rotation is done in place. The trace view is drawn up to an 8 × 8 grid.',
  question: 'Rotate a square matrix 90 degrees clockwise, changing the matrix itself instead of returning a new one.',
  approaches: [
    { name: 'Transpose, then reverse each row', intuition: 'Swapping across the main diagonal and then reversing every row moves each value to its clockwise destination without a second matrix.', time: 'O(n²)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <RotateImageScene run={run} step={step} />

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

export default function RotateImageVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Rotate a square matrix in place by moving each position to its quarter-turn destination while preserving values needed by later moves.</p>
    </>}
    />
  )
}
