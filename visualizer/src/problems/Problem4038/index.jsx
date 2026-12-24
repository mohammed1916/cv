import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BlockView from './BlockView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty table of blocks.' },
    { id: 'scan', label: 'Scan', description: 'Look at the next index.' },
    { id: 'run', label: 'New block', description: 'This value starts a new block.' },
    { id: 'continue', label: 'Continue', description: 'This value extends the open block.' },
    { id: 'count', label: 'Count', description: 'Collect values with one block.' },
    { id: 'done', label: 'Result', description: 'Return the count.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Array of values (e.g. [1,2,2,1])',
  url: 'https://leetcode.com/problems/count-integers-appearing-in-a-single-block/',
  complexity: 'O(n) time and O(d) space for n values with d distinct values. The visualization caps the array at 20 values; the official limit is 100.',
  question: "Count the values whose copies sit together in a single run.",
  approaches: [
    { name: "Run starts", intuition: "Mark each place where a value starts a new run; values that start exactly one run count.", time: "O(n)", space: "O(d)" },
  ],
  examples: [
    { label: 'Mixed blocks', input: '[1,2,2,1,3,3,3,4]' },
    { label: 'Split value', input: '[5,5,6,5]' },
    { label: "Single value", input: "[1]" },
    { label: "Equal run", input: "[7,7,7]" },
    { label: "Largest values", input: "[100,100,1,100]" },
    { label: "Long run: 20 values", input: "[1,2,2,2,4,5,3,1,4,2,3,5,1,1,1,2,5,1,3,1]" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <BlockView run={run} step={step} />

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

export default function CountIntegersSingleBlock() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
