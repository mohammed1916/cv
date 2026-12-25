import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/divide-two-integers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DivideTwoIntegersScene from './DivideTwoIntegersScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '29',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Input as JSON: {"dividend": n, "divisor": m}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ dividend: Number(example.values.dividend), divisor: Number(example.values.divisor) }),
  })),
  complexity: 'Time is O(log² q) for quotient q: each committed chunk doubles, and each chunk search doubles at most 31 times. Space is O(1) apart from the visual record of chunks.',
  question: 'Given a dividend and a divisor (both signed 32-bit integers), return the quotient truncated toward zero, without multiplication, division or modulo. The only overflowing case is clamped to the 32-bit maximum.',
  approaches: [
    { name: 'Repeated subtraction', intuition: 'Subtract the divisor until less than it remains. Correct, but a quotient near 2^31 needs billions of steps.', time: 'O(q)', space: 'O(1)' },
    { name: 'Doubling chunks', intuition: 'Subtract the largest divisor-multiple chunk (divisor × 2^k) that fits, then repeat with what remains. Each committed chunk removes about half of what is left.', time: 'O(log² q)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <DivideTwoIntegersScene run={run} step={step} />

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

export default function DivideTwoIntegersVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
