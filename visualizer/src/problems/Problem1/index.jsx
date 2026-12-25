import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/two-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TwoSumScene from './TwoSumScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '1',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"nums": [...], "target": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(n) with one pass and O(1) lookups on average. Space is O(n) for the map of values already seen.',
  question: 'Given an array of integers and a target, return the indices of two different positions whose values add up to the target.',
  approaches: [
    { name: 'Hash map of seen values', intuition: 'For each value, look up target minus value among earlier values, then store the current value.', time: 'O(n)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <TwoSumScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function TwoSum() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Find a prior complement before storing the current value, so two distinct indices sum to the target.</p>}
    />
  )
}
