import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/permutations.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PermutationsScene from './PermutationsScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '46',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Distinct integers (JSON array)',
  // Presets with values outside the official range are left out of the picker; config/examples keeps them.
  examples: authoredExamples
    .map(example => ({ label: example.label, input: JSON.stringify(example.nums) }))
    .filter(example => { try { parseInput(example.input); return true } catch { return false } }),
  complexity: 'Time is O(n × n!) and space is O(n × n!) for the output, plus O(n) for the recursion path. The trace view uses the official size limit of six values.',
  question: 'Given distinct integers, return every ordering that uses each integer exactly once.',
  approaches: [
    { name: 'Backtracking with a used flag per position', intuition: 'Choose one unused position at each depth, recurse, and undo the choice before trying the next position.', time: 'O(n × n!)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PermutationsScene run={run} step={step} />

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

export default function PermutationsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Build permutations by choosing one unused index at each depth and undoing that choice after its subtree is explored.</p>
    </>}
    />
  )
}
