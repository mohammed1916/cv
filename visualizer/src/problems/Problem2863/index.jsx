import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import SemiDecreasingView from "./SemiDecreasingView";
import { code, python, parseInput, buildTrace, pythonLineMap, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2863",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Array JSON, e.g. [2,4,1,3]",
  url: "https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/",
  complexity: "O(n^2) time and O(1) extra space in the trace, which scans each left end's right ends until the first smaller value. The visualization caps the array at 20 values.",
  question: "Find the longest subarray whose first value is greater than its last value.",
  approaches: [
    { name: "Compare each pair of ends", intuition: "For each left end, look for the farthest right end with a smaller value.", time: "O(n^2)", space: "O(1)" },
    { name: "Monotonic stack candidates", intuition: "Keep only useful left ends on a decreasing stack and search for the farthest matching right end.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: "[2,4,1,3] gives 3", input: "[2,4,1,3]" },
    { label: "[7,6,1,5] gives 4", input: "[7,6,1,5]" },
    { label: "[1,2,3,4] gives 0", input: "[1,2,3,4]" },
    { label: "Single value", input: "[1]" },
    { label: "Equal values", input: "[3,3,3]" },
    { label: "Negative and very large values", input: "[-5,1000000000,-5,0]" },
    { label: "Long run: 20 values", input: "[1,9,12,16,13,14,19,17,3,8,0,11,15,5,4,7,10,2,18,6]" },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <SemiDecreasingView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2863Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Answer: ${run.answer}.` : ""}
        </p>
      )}
    />
  );
}
