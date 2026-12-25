import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/next-permutation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NextPermutationScene from './NextPermutationScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '31',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array as JSON, e.g. [1,3,2]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) for n values: one right-to-left scan for the pivot, one for the successor, and one reversal. Space is O(1) because the array is changed in place.',
  question: 'Rearrange a list of integers into the next arrangement in dictionary order, in place. If the list is already the largest arrangement, wrap to the smallest one.',
  approaches: [
    { name: 'Pivot, successor, reverse', intuition: 'Find the rightmost ascent, swap its left value with the smallest larger value to its right, then reverse the descending suffix so it becomes ascending.', time: 'O(n)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <NextPermutationScene run={run} step={step} />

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

export default function NextPermutationVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Find the rightmost ascent, exchange its pivot with the next larger suffix value, and reverse the suffix to make the smallest possible increase.</p>
    </>}
    />
  )
}
