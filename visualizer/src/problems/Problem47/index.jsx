import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/permutations-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PermutationsIIScene from './PermutationsIIScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '47',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integers that may repeat (JSON array)',
  // Presets with values outside the official range are left out of the picker; config/examples keeps them.
  examples: authoredExamples
    .map(example => ({ label: example.label, input: JSON.stringify(example.nums) }))
    .filter(example => { try { parseInput(example.input); return true } catch { return false } }),
  complexity: 'Time is O(n × n!) in the worst case and space is O(n) for the path, plus the output. The trace view uses six values at most.',
  question: 'Given integers that may repeat, return every distinct ordering that uses each element once.',
  approaches: [
    { name: 'Sorted backtracking with a duplicate-skip rule', intuition: 'Sort the values. At each depth, skip a copy when the equal copy before it is unused, so each distinct ordering is built along exactly one branch.', time: 'O(n × n!)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PermutationsIIScene run={run} step={step} />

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

export default function PermutationsIIVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Sort the values, then backtrack over unused positions, skipping an equal copy whose earlier copy is unused so each distinct ordering is produced once.</p>
    </>}
    />
  )
}
