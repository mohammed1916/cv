import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/spiral-matrix-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SpiralMatrixIIScene from './SpiralMatrixIIScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '59',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (integer from 1 to 20)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n²): every cell is written once. Space is O(n²) for the output matrix.',
  question: 'Given n, fill an n × n matrix with the numbers 1 to n² in clockwise spiral order, starting at the top-left corner.',
  approaches: [
    { name: 'Shrinking boundaries', intuition: 'Keep top, bottom, left and right. Fill one side at a time, then move that boundary inward. Stop when the rectangle is empty.', time: 'O(n²)', space: 'O(n²)' },
  ],
}

const renderVisual = ({ run, step }) => <SpiralMatrixIIScene run={run} step={step} />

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

export default function SpiralMatrixIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

