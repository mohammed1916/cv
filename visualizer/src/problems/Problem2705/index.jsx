import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import CompactDecisionView from "./CompactDecisionView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "2705",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON object or array to compact (JSON has no undefined, so omit those)",
  url: "https://leetcode.com/problems/compact-object/",
  complexity: "O(s) time for s entries in the value, since every entry is visited once, with recursion depth equal to the nesting. The visualization caps nesting at 4 levels and 30 entries; the page keeps the value small for teaching.",
  question: "Given a value, return a copy with every falsy entry removed from objects and arrays.",
  approaches: [
    { name: "Recursive filter", intuition: "Walk the value and keep only truthy entries, recursing into nested containers.", time: "O(size)", space: "O(size)" },
  ],
  examples: [
    { label: "Example", input: '[null,0,5,"a",false,[],{"x":0,"y":[false,2]}]' },
    { label: "Object", input: '{"a":1,"b":null,"c":{"d":""},"e":[0,{}]}' },
    { label: 'Empty array', input: '[]' },
    { label: 'Single null', input: '[null]' },
    { label: 'Equal falsy values', input: '[0,0,"",false,null]' },
    { label: 'Long run: 30 entries', input: '[{"v":[0,7,0]},{"v":[5,6,9]},{"v":[2,3,8]},{"v":[7,2,7]},{"v":[4,9,6]},{"v":[9,8,5]}]' },
  ],
};

const renderVisual = ({ run, step }) => <CompactDecisionView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2705Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
