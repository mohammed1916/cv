import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import DeepEqualTreeView from "./DeepEqualTreeView";
import { code, python, parseInput, buildTrace, pythonLineMap, phases } from "./algorithm.js";

const definition = {
  number: "2628",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'Two JSON values (e.g. {"o1":{"a":1,"b":[1,2]},"o2":{"b":[1,2],"a":1}})',
  url: "https://leetcode.com/problems/json-deep-equal/description/",
  complexity: "O(N) time for N total nodes across both values, one visit per node pair that is reached, and O(D) stack space for nesting depth D. The visualization caps each value at 20 nodes and depth 4.",
  question: "Given two JSON-like values, decide whether they are deeply equal, comparing arrays and objects by their contents.",
  approaches: [
    { name: "Recursive comparison", intuition: "Compare types first, then compare arrays by index and objects by key sets, recursing on each child.", time: "O(size)", space: "O(depth)" },
  ],
  examples: [
    { label: "Same keys in another order", input: '{"o1":{"a":1,"b":[1,2]},"o2":{"b":[1,2],"a":1}}' },
    { label: "Array order matters", input: '{"o1":[1,2],"o2":[2,1]}' },
    { label: "Array versus object", input: '{"o1":[],"o2":{}}' },
    { label: "Boolean versus number", input: '{"o1":[1,{"x":true}],"o2":[1,{"x":1}]}' },
    { label: 'Equal numbers', input: '{"o1":1,"o2":1}' },
    { label: 'Null versus empty string', input: '{"o1":null,"o2":""}' },
    { label: 'Deep nesting at the limit', input: '{"o1":[[[[1]]]],"o2":[[[[1]]]]}' },
    { label: 'Long run: shared keys in other order', input: '{"o1":{"a":[1,2,3,{"b":4}],"c":{"d":[5,6]}},"o2":{"c":{"d":[5,6]},"a":[1,2,3,{"b":4}]}}' },
  ],
};

const renderVisual = ({ run, step }) => <DeepEqualTreeView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2628Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Final answer: ${run.result ? "true" : "false"}.` : ""}
        </p>
      )}
    />
  );
}
