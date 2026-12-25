import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import OnceGateView from "./OnceGateView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "2666",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with calls, a list of argument lists (e.g. {"calls":[[1,2],[3],[]]})',
  url: "https://leetcode.com/problems/allow-one-function-call/",
  complexity: "O(c) time for c calls, with O(1) extra state beyond the recorded results. The visualization caps calls at 6 with up to 4 integer arguments each; the page caps calls at 6 for teaching. fn is a stand-in that sums its arguments.",
  question: "Write a wrapper that lets a function run once and returns its first result on every later call.",
  approaches: [
    { name: "Flag and cached result", intuition: "Store whether the function has run and reuse the saved result after the first call.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: "Example", input: '{"calls":[[1,2],[3],[]]}' },
    { label: "Single call", input: '{"calls":[[4]]}' },
    { label: "No arguments", input: '{"calls":[[],[7]]}' },
    { label: 'Single empty call', input: '{"calls":[[]]}' },
    { label: 'Four arguments', input: '{"calls":[[1,2,3,4]]}' },
    { label: 'Zero and negative arguments', input: '{"calls":[[0,-1],[5]]}' },
    { label: 'Long run: 6 calls', input: '{"calls":[[64],[2,7],[95,65,3],[78,15,68,57],[17],[0,68]]}' },
  ],
};

const renderVisual = ({ run, step }) => <OnceGateView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2666Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Result: ${run.result.filter((r) => r.returned).length} real call(s), others undefined.` : ""}
        </p>
      )}
    />
  );
}
