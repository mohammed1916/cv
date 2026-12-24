import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ShaftView from './ShaftView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the table of subsets.' },
    { id: 'base', label: 'First stop', description: 'Start the route at one request.' },
    { id: 'relax', label: 'Extend', description: 'Travel to a new request and store a faster time.' },
    { id: 'keep', label: 'Keep', description: 'The stored time is already faster.' },
    { id: 'done', label: 'Result', description: 'Report the earliest finish.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with start and requests as [arrival, floor] pairs, e.g. {"start":1,"requests":[[0,5],[3,2]]}',
  url: 'https://leetcode.com/problems/elevator-requests-iii/',
  complexity: 'O(2^r * r^2) time and O(2^r * r) space for r requests. The visualization caps requests at 6, floors at 20 and arrival times at 30; the official limit is 16 requests.',
  question: "Find the earliest finish for each set of served requests and last stop, counting a request only once the elevator reaches its floor after arrival.",
  approaches: [
    { name: "Subset DP over last stop", intuition: "Track the earliest time for each served subset and last stop, extending one request at a time.", time: "O(2^r x r^2)", space: "O(2^r x r)" },
  ],
  examples: [
    { label: 'Three requests', input: '{"start":1,"requests":[[0,5],[3,2],[4,4]]}' },
    { label: 'Early arrival', input: '{"start":3,"requests":[[10,1],[0,4],[2,4],[12,2]]}' },
    { label: "Request at start floor", input: "{\"start\":1,\"requests\":[[0,1]]}" },
    { label: "Duplicate requests at one time", input: "{\"start\":5,\"requests\":[[2,8],[2,8]]}" },
    { label: "Extreme arrivals and floors", input: "{\"start\":1,\"requests\":[[0,20],[30,1],[30,20]]}" },
    { label: "Long run: six requests", input: "{\"start\":10,\"requests\":[[2,9],[20,11],[29,18],[25,16],[22,3],[18,14]]}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ShaftView run={run} step={step} />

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

export default function ElevatorRequestsIII() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
