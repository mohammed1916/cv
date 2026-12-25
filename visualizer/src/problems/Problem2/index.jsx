import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/add-two-numbers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AddTwoNumbersScene from './AddTwoNumbersScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '2',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"l1": [...], "l2": [...]} (digits, least significant first)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ l1: example.l1, l2: example.l2 }),
  })),
  complexity: 'Time is O(max(m, n)) for lists of length m and n, since each column is visited once. Space is O(max(m, n)) for the result.',
  question: 'Two numbers are stored as digit lists with the least significant digit first. Return the digit list of their sum.',
  approaches: [
    { name: 'Column addition with a carry', intuition: 'Add the digits in each column with the carry from the previous column. Each new digit is sum mod 10, and the carry is sum div 10.', time: 'O(max(m, n))', space: 'O(max(m, n))' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <AddTwoNumbersScene run={run} step={step} />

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

export default function AddTwoNumbers() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
