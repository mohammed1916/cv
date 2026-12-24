import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SpacingView from './SpacingView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no recorded positions.' },
    { id: 'collect', label: 'Collect', description: 'Record the index of each value.' },
    { id: 'count', label: 'Ready', description: 'Every value has its positions.' },
    { id: 'check', label: 'Check', description: 'Test one value for exactly three equal gaps.' },
    { id: 'add', label: 'Count', description: 'Add a value that passes.' },
    { id: 'done', label: 'Result', description: 'Return the count.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Array of values (e.g. [1,2,1,1])',
  url: 'https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/',
  complexity: 'O(n) time and O(n) space for n values. The visualization caps the array at 20 values; the official limit is 100.',
  question: "Count the values that occur exactly three times with equal gaps between their positions.",
  approaches: [
    { name: "Gather indices per value", intuition: "Collect each value's indices and test the two gaps for values with exactly three hits.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two matches', input: '[3,1,3,2,3,1,1,4,4,4]' },
    { label: 'Four occurrences', input: '[4,7,4,9,4,7,7,7,1]' },
    { label: "Equal values", input: "[5,5,5]" },
    { label: "Largest and smallest values", input: "[100,1,100]" },
    { label: "Single occurrence each", input: "[9,8,7]" },
    { label: "Long run: 20 values", input: "[10,22,28,25,29,87,63,14,25,74,49,46,87,13,9,42,62,11,71,85]" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SpacingView run={run} step={step} />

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

export default function CountValuesEquallySpacedI() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
