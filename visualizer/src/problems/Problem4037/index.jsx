import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SplitGcdView from "./SplitGcdView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4037",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums (2 to 9 positive integers)',
  url: "https://leetcode.com/problems/maximum-valid-split-positions-ii/",
  complexity: "The straightforward version scores each of the n + 1 candidate arrays with prefix and suffix gcd tables, for O(n^2 log V) time and O(n) extra space per candidate. The visualization caps the array at 9 values; the official bounds are not verified in this draft.",
  question: "Remove one element, then count the cut points where the gcd of the left part equals the gcd of the right part.",
  approaches: [
    { name: "Prefix and suffix gcd tables", intuition: "Score each candidate removal with prefix and suffix gcd tables.", time: "O(n^2 log V)", space: "O(n)" },
  ],
  examples: [
    { label: "Repeated pairs", input: '{"nums":[5,5,5]}' },
    { label: "Removal helps", input: '{"nums":[2,4,6]}' },
    { label: "Mixed factors", input: '{"nums":[6,3,9,12]}' },
    { label: "Two values, smallest", input: "{\"nums\":[1,2]}" },
    { label: "Equal values", input: "{\"nums\":[8,8,8,8]}" },
    { label: "Largest values", input: "{\"nums\":[1000000000,999999999]}" },
    { label: "Long run: nine values", input: "{\"nums\":[90743428,275997193,660467667,434725553,637168852,777608863,957402165,759863111,352189923]}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SplitGcdView run={run} step={step} />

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

export default function Problem4037Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} A split counts when the gcd of everything before it equals the gcd of everything after it.</p>}
    />
  );
}
