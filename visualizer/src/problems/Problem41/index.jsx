import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/first-missing-positive.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FirstMissingPositiveScene from './Problem41Scene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '41',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of integers (e.g. [3,4,-1,1])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): each value is moved into its home slot at most once, and the final scan is linear. Space is O(1) because the array is rearranged in place.',
  question: 'Given an array of integers, return the smallest positive integer that does not appear in it, using only constant extra space.',
  approaches: [
    { name: 'Cyclic placement', intuition: 'Use the array itself as a hash table. Swap each value in 1..n into the slot whose index is value - 1, then the first slot holding the wrong value reveals the answer.', time: 'O(n)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <FirstMissingPositiveScene run={run} step={step} />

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

export default function FirstMissingPositiveVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A value is moved only when it fits in 1..n and is not already in its home slot; the final scan reads the answer from the first mismatch.</p>
  </>}
    />
  )
}
