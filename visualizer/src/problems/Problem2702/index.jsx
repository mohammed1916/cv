import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import MinOperationsView from "./MinOperationsView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "2702",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums, x and y (e.g. {"nums":[3,4],"x":3,"y":1})',
  url: "https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/",
  complexity: "O(n log max) time and O(1) extra space for n values, using binary search on the number of operations. The visualization caps nums at 8 values from 1 to 50 and x at 10; the page keeps nums short for teaching.",
  question: "Given an array, find the minimum number of operations to make every element non-positive, where each operation subtracts from a range.",
  approaches: [
    { name: "Binary search on operations", intuition: "Guess a count and check whether the excess can be covered by that many operations.", time: "O(n log(max))", space: "O(1)" },
  ],
  examples: [
    { label: "Example", input: '{"nums":[3,4],"x":3,"y":1}' },
    { label: "Three equal values", input: '{"nums":[1,1,1],"x":2,"y":1}' },
    { label: "Single value", input: '{"nums":[5],"x":3,"y":1}' },
    { label: 'Two values, smallest bounds', input: '{"nums":[1,1],"x":2,"y":1}' },
    { label: 'Equal values, wide gap', input: '{"nums":[7,7,7,7],"x":10,"y":2}' },
    { label: 'Largest values', input: '{"nums":[50,50,50,50,50,50,50,50],"x":10,"y":9}' },
    { label: 'Long run: 8 values', input: '{"nums":[12,5,14,31,20,7,44,47],"x":10,"y":1}' },
  ],
};

const renderVisual = ({ run, step }) => <MinOperationsView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2702Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Answer: ${run.result} operation${run.result === 1 ? "" : "s"}.` : ""}
        </p>
      )}
    />
  );
}
