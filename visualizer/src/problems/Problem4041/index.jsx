import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SumTableView from './SumTableView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Only the empty sum is free.' },
    { id: 'reach', label: 'Reach', description: 'List the values this element can become.' },
    { id: 'copy', label: 'Copy', description: 'Start the new row from the old one.' },
    { id: 'improve', label: 'Extend', description: 'Add this element to a reachable sum.' },
    { id: 'commit', label: 'Commit', description: 'Adopt the new row.' },
    { id: 'done', label: 'Result', description: 'Report the target cost or -1.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums and target, e.g. {"nums":[2,3],"target":5}',
  url: 'https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/',
  complexity: 'O(n * target * V) time where V is the number of values each element reaches, plus a breadth-first search per element. The visualization caps nums at 6 values, values at 20 and target at 30.',
  question: "Each element may be doubled or halved at a cost; find the cheapest way to reach the target sum.",
  approaches: [
    { name: "Subset-sum table with a search per element", intuition: "Keep the cheapest way to reach every sum, element by element.", time: "O(n x target x V)", space: "O(target)" },
  ],
  examples: [
    { label: 'Doubling helps', input: '{"nums":[3,5,4],"target":10}' },
    { label: 'Halving helps', input: '{"nums":[5,6],"target":7}' },
    { label: "One value", input: "{\"nums\":[1],\"target\":1}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4],\"target\":8}" },
    { label: "Largest values and target", input: "{\"nums\":[20,20,20,20,20,20],\"target\":30}" },
    { label: "Long run: six values", input: "{\"nums\":[2,13,2,1,11,11],\"target\":25}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SumTableView run={run} step={step} />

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

export default function MinimumOperationsSubsetSumII() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
