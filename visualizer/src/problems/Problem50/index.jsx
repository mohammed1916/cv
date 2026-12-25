import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/powx-n.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PowXNScene from './PowXNScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '50',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'x and n (for example: 2 10)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.x} ${example.n}` })),
  complexity: 'Time is O(log |n|), one step per bit of the exponent. Space is O(1) for the iterative form.',
  question: 'Compute x raised to the integer power n, where n may be negative.',
  approaches: [
    { name: 'Binary exponentiation', intuition: 'Write n in binary. Square the base at each bit, and multiply it into the result when that bit is 1. Negative n becomes 1/x with -n.', time: 'O(log |n|)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PowXNScene run={run} step={step} />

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

export default function PowXNVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Compute x raised to power n efficiently using binary exponentiation.</p>
    </>}
    />
  )
}
