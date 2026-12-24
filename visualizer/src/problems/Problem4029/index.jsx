import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ElevatorShaftView from "./ElevatorShaftView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4029",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with start (floor) and requests ([arrival, floor] pairs)',
  url: "https://leetcode.com/problems/elevator-requests-iv/",
  complexity: "O(2^m * m^2) time and O(2^m * m) space for m requests. The visualization caps m at 6. Each request is served the first time the elevator reaches its floor at or after its arrival, so the search only needs to order the requests.",
  question: "Find the earliest finish time for every subset of requests and every last request served.",
  approaches: [
    { name: "Subset DP with earliest finish", intuition: "Track the earliest finish for each subset and last request, extending one request at a time.", time: "O(2^m x m^2)", space: "O(2^m x m)" },
  ],
  examples: [
    { label: "Two requests out of order", input: '{"start":0,"requests":[[0,3],[2,1]]}' },
    { label: "Late arrivals", input: '{"start":5,"requests":[[10,5],[3,8],[12,2]]}' },
    { label: "Single request", input: '{"start":0,"requests":[[4,4]]}' },
    { label: "Request at the start floor", input: "{\"start\":0,\"requests\":[[0,0]]}" },
    { label: "Duplicate requests at one time", input: "{\"start\":4,\"requests\":[[1,4],[1,4]]}" },
    { label: "Top and bottom floors", input: "{\"start\":0,\"requests\":[[0,20],[20,0]]}" },
    { label: "Long run: six requests", input: "{\"start\":10,\"requests\":[[1,12],[17,6],[18,5],[17,12],[5,12],[16,17]]}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ElevatorShaftView run={run} step={step} />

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

export default function Problem4029Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} The table keeps, for each set of served requests and each last request, the earliest time that set can be finished.</p>}
    />
  );
}
