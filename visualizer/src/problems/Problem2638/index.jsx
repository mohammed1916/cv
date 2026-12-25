import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import OverviewVisual from './OverviewVisual'
import edgeCaseData from "./edgeCaseData.json"
import KFreeView from "./KFreeView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "2638",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums and k (e.g. {"nums":[2,4,5,7],"k":2})',
  url: "https://leetcode.com/problems/count-the-number-of-k-free-subsets/",
  complexity: "O(n log n) time for n values, from the sort; the chain walk visits each value once after that, and the set gives constant-time membership. O(n) extra space. The visualization caps nums at 12 values from 1 to 40 and k at 10. The official modulo and integer-range rules are not restated here, so this trace returns the exact count.",
  question: "Given an array of positive integers and a value k, count the subsets in which no two elements differ by exactly k.",
  approaches: [
    { name: "Sort and grouped chains", intuition: "Group numbers into chains differing by k, then count valid subsets in each chain with a small DP.", time: "O(n log n)", space: "O(n)" },
    { name: "Backtracking", intuition: "Try including or excluding each element while checking conflicts with chosen elements.", time: "O(2^n)", space: "O(n)" },
  ],
  examples: [
    { label: "Two chains of two", input: '{"nums":[2,4,5,7],"k":2}' },
    { label: "Three pairs", input: '{"nums":[1,2,3,4,5,6],"k":3}' },
    { label: "No conflicts", input: '{"nums":[1,3,5,7],"k":1}' },
    { label: "Empty input", input: '{"nums":[],"k":4}' },
    { label: 'Single value with large k', input: '{"nums":[9],"k":10}' },
    { label: 'Two values with k one', input: '{"nums":[5,6],"k":1}' },
    { label: 'Alternating extremes at the limit', input: '{"nums":[1,40,2,39,3,38,4,37,5,36,6,35],"k":10}' },
    { label: 'Long run: twelve distinct values', input: '{"nums":[38,5,2,12,33,26,19,28,37,32,6,11],"k":4}' },
  ],
};

const renderVisual = ({ run, step }) => <KFreeView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CountKFreeSubsets() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <p>
          {step.message} Each chain is counted on its own, then the counts multiply because chains cannot conflict with each other.
        </p>
      )}
    />
  );
}
